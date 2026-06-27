"use server";

import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendOrderEmails } from "@/lib/mailgun";
import { saveOrder } from "@/lib/supabase";
import type { OrderState } from "@/lib/order-state";
import { orderSchema } from "@/lib/validation";

export async function submitOrder(
  _prev: OrderState,
  formData: FormData,
): Promise<OrderState> {
  // 1) Honeypot — bots fill hidden fields. Pretend success, do nothing.
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success", message: "Thank you! Your order is in." };
  }

  // 2) Rate limit by IP (best-effort speed bump)
  const hdrs = await headers();
  const ip = (hdrs.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
  if (!checkRateLimit(ip)) {
    return {
      status: "error",
      message:
        "You've sent a few requests in a row. Please wait a minute and try again.",
    };
  }

  // 3) Validate (server-side is the real gate). Coerce any missing field to
  // an empty string so the customer always gets a friendly message instead
  // of a raw "expected string, received null".
  const field = (key: string): string => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  const parsed = orderSchema.safeParse({
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    piece: field("piece"),
    quantity: field("quantity"),
    message: field("message"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const order = parsed.data;

  // 4) Save the order — never lose one
  try {
    await saveOrder(order);
  } catch (err) {
    console.error("[order] failed to save", err);
    return {
      status: "error",
      message:
        "Sorry — something went wrong saving your order. Please try again in a moment, or email us directly.",
    };
  }

  // 5) Send emails — best-effort, a failure here shouldn't lose the order
  try {
    await sendOrderEmails(order);
  } catch (err) {
    console.error("[order] failed to send emails", err);
  }

  const firstName = order.name.split(" ")[0];
  return {
    status: "success",
    message: `Thank you, ${firstName}! Your order for the ${order.piece} is in. We've sent a confirmation to ${order.email} and will be in touch soon. 💛`,
  };
}
