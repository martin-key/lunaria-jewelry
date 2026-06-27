import type { OrderInput } from "./validation";

/**
 * Sends the two order emails through Mailgun's HTTP API (no extra
 * dependencies). All secrets stay server-side. No-op (with a warning)
 * until Mailgun is configured.
 */

interface MailgunConfig {
  apiKey: string;
  domain: string;
  from: string;
  owner: string;
  baseUrl: string;
}

function getConfig(): MailgunConfig | null {
  const apiKey = process.env.MAILGUN_API_KEY;
  const domain = process.env.MAILGUN_DOMAIN;
  const owner = process.env.ORDER_NOTIFY_EMAIL;
  if (!apiKey || !domain || !owner) return null;

  const from = process.env.MAILGUN_FROM || `Lunaria <orders@${domain}>`;
  const baseUrl =
    process.env.MAILGUN_REGION === "eu"
      ? "https://api.eu.mailgun.net"
      : "https://api.mailgun.net";

  return { apiKey, domain, from, owner, baseUrl };
}

interface Message {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

async function send(cfg: MailgunConfig, msg: Message): Promise<void> {
  const body = new URLSearchParams();
  body.set("from", cfg.from);
  body.set("to", msg.to);
  body.set("subject", msg.subject);
  body.set("text", msg.text);
  body.set("html", msg.html);
  if (msg.replyTo) body.set("h:Reply-To", msg.replyTo);

  const auth = Buffer.from(`api:${cfg.apiKey}`).toString("base64");
  const res = await fetch(`${cfg.baseUrl}/v3/${cfg.domain}/messages`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}` },
    body,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Mailgun responded ${res.status}: ${detail}`);
  }
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Sends owner notification + customer confirmation. */
export async function sendOrderEmails(order: OrderInput): Promise<void> {
  const cfg = getConfig();
  if (!cfg) {
    console.warn(
      "[mailgun] not configured — emails were NOT sent. Add MAILGUN_API_KEY, MAILGUN_DOMAIN and ORDER_NOTIFY_EMAIL to enable.",
    );
    return;
  }

  const firstName = order.name.split(" ")[0];

  // 1) Notify the shop owner
  await send(cfg, {
    to: cfg.owner,
    replyTo: order.email,
    subject: `New Lunaria order — ${order.piece} ×${order.quantity}`,
    text: [
      `New order received 🌙`,
      ``,
      `Piece:    ${order.piece}`,
      `Quantity: ${order.quantity}`,
      ``,
      `Name:  ${order.name}`,
      `Email: ${order.email}`,
      `Phone: ${order.phone || "—"}`,
      ``,
      `Message:`,
      order.message || "(none)",
    ].join("\n"),
    html: ownerHtml(order),
  });

  // 2) Reassure the customer
  await send(cfg, {
    to: order.email,
    replyTo: cfg.owner,
    subject: "Thank you for your Lunaria order 🌙",
    text: [
      `Hi ${firstName},`,
      ``,
      `Thank you so much for your order — it's landed safely and I'm so happy you found something you love.`,
      ``,
      `Here's what you ordered:`,
      `  • ${order.piece} ×${order.quantity}`,
      ``,
      `Because every piece is made by hand to order, I'll be in touch very soon to confirm the details and arrange delivery across Bulgaria.`,
      ``,
      `With love,`,
      `Lunaria`,
    ].join("\n"),
    html: customerHtml(order, firstName),
  });
}

/* ---- Simple, on-brand HTML templates --------------------------------- */

const SHELL = (inner: string) => `
<div style="background:#fbf7f1;padding:32px 0;font-family:Helvetica,Arial,sans-serif;color:#3e362e;">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e7d9c5;border-radius:18px;overflow:hidden;">
    <div style="background:#be6a4c;padding:22px 28px;">
      <span style="color:#fbf7f1;font-size:22px;font-weight:600;letter-spacing:1px;font-family:Georgia,serif;">🌙 Lunaria</span>
    </div>
    <div style="padding:28px;">${inner}</div>
    <div style="padding:18px 28px;border-top:1px solid #f0e7d9;color:#8a8073;font-size:12px;">
      Lunaria · Handmade jewelry · Made with love in Bulgaria
    </div>
  </div>
</div>`;

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:6px 12px 6px 0;color:#8a8073;font-size:13px;white-space:nowrap;">${label}</td>
    <td style="padding:6px 0;font-size:14px;color:#3e362e;">${value}</td>
  </tr>`;
}

function ownerHtml(order: OrderInput): string {
  return SHELL(`
    <h2 style="margin:0 0 4px;font-family:Georgia,serif;font-size:22px;">New order received</h2>
    <p style="margin:0 0 18px;color:#8a8073;font-size:14px;">A new order just came in through your website.</p>
    <table style="border-collapse:collapse;width:100%;">
      ${row("Piece", `<strong>${esc(order.piece)}</strong>`)}
      ${row("Quantity", String(order.quantity))}
      ${row("Name", esc(order.name))}
      ${row("Email", `<a href="mailto:${esc(order.email)}" style="color:#be6a4c;">${esc(order.email)}</a>`)}
      ${row("Phone", order.phone ? esc(order.phone) : "—")}
    </table>
    ${
      order.message
        ? `<p style="margin:18px 0 6px;color:#8a8073;font-size:13px;">Message</p>
           <div style="background:#fbf7f1;border:1px solid #f0e7d9;border-radius:10px;padding:12px 14px;font-size:14px;white-space:pre-wrap;">${esc(order.message)}</div>`
        : ""
    }
  `);
}

function customerHtml(order: OrderInput, firstName: string): string {
  return SHELL(`
    <h2 style="margin:0 0 10px;font-family:Georgia,serif;font-size:24px;">Thank you, ${esc(firstName)} 💛</h2>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">
      Your order has landed safely and I'm so happy you found something you love.
      Because every piece is made by hand to order, I'll be in touch very soon to
      confirm the details and arrange delivery.
    </p>
    <div style="background:#fbf7f1;border:1px solid #f0e7d9;border-radius:12px;padding:16px 18px;margin:18px 0;">
      <p style="margin:0;font-size:13px;color:#8a8073;">Your order</p>
      <p style="margin:6px 0 0;font-size:16px;font-family:Georgia,serif;">${esc(order.piece)} &times;${order.quantity}</p>
    </div>
    <p style="margin:0;font-size:15px;line-height:1.6;">With love,<br/>Lunaria</p>
  `);
}
