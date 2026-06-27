# 🌙 Lunaria — Your Owner's Guide

Hello! This is your plain-English guide to running and updating your website.
You do **not** need to be technical to follow it. Take it one section at a time.

Your website is built and already connected to your **database** (Supabase).
Two things are left for you to switch on — **emails** (Mailgun) and
**publishing** (Vercel) — and this guide walks you through both.

---

## 1. The quick map of what you have

- A beautiful one-page website for Lunaria.
- A **database** that stores your products and every order (already set up).
- An **order form** that (once emails are on) emails you the order and emails
  the customer a friendly confirmation.
- One simple file for your words and photos, and a friendly admin screen for
  your products.

**The short to-do list to go fully live:**
1. Add your secret database key (5 minutes) — Section 4.
2. Set up Mailgun for the emails (15 minutes) — Section 5.
3. Publish on Vercel (15 minutes) — Section 6.

---

## 2. Looking at the site on your own computer (optional)

In a terminal, inside the project folder:

```bash
npm install      # only needed the first time
npm run dev
```

Then open the address it prints (usually <http://localhost:3000>).
Press `Ctrl + C` in the terminal to stop it.

---

## 3. Changing your words and photos

### 3a. Your products (the collection)

Your products live in your database, with a friendly editing screen:

➡️ **Open your products table:**
<https://supabase.com/dashboard/project/sbdgezhsmmumluaxzyhs/editor>

Click the **products** table. You can edit any cell directly:

| Column        | What it means                                              |
| ------------- | ---------------------------------------------------------- |
| `name`        | The piece's name (e.g. "Crescent Necklace")                |
| `category`    | One of: `Necklaces`, `Earrings`, `Bracelets`, `Rings`      |
| `description` | One warm sentence                                          |
| `price`       | A whole number in euros (e.g. `38` shows as €38)           |
| `image`       | A photo path or web link (see below). Leave empty for now. |
| `is_active`   | `true` to show it, `false` to hide it                      |
| `sort_order`  | Lower numbers appear first                                 |

To **add a piece**, click *Insert → Insert row*. Changes appear on the live
site within a minute.

**Adding a product photo:** put your image file into the project's `public`
folder (for example `public/products/crescent.jpg`), then set that product's
`image` cell to `/products/crescent.jpg`. Or paste a web link to a photo.

### 3b. Your story, hero photo, contact email and quotes

All your other words and photos are in **one file**:

➡️ `lib/site-content.ts`

Open it and change the text between the quote marks. It's commented to guide
you. There you can set:

- The **tagline** and the intro paragraph in the hero.
- The big **hero photo** of your signature piece.
- Your **story** paragraphs and the **studio photo**.
- Your **contact email** and **Instagram / Facebook** links (footer).
- The three **customer quotes**.

**Adding the hero or story photo:** drop the image into the `public` folder
(e.g. `public/hero.jpg`), then set `heroImage: "/hero.jpg"` (or
`image: "/story.jpg"` for the story). Until you do, a tasteful placeholder
shows in its place.

---

## 4. Turn on order-saving (add your secret database key)

Your website reads products with a public key (already set). To **save orders**
it needs your **secret** key, which only you should ever see.

1. Open your database API keys:
   <https://supabase.com/dashboard/project/sbdgezhsmmumluaxzyhs/settings/api-keys>
2. Find the **`service_role`** key and copy it (it's a long secret string).
3. Open the file `.env.local` in the project and paste it after
   `SUPABASE_SERVICE_ROLE_KEY=`.
4. Save the file. If the site is running, stop it (`Ctrl + C`) and run
   `npm run dev` again.

> 🔒 The `.env.local` file is private and never shared or published. Keep your
> `service_role` key secret — treat it like the key to your shop.

You'll add this same key to Vercel in Section 6 so the live site can save
orders too.

---

## 5. Turn on the emails (Mailgun)

This makes the site email **you** each order and email the **customer** a
confirmation.

1. Create a free account at <https://www.mailgun.com>.
2. Add and **verify a sending domain** (e.g. `mg.yourdomain.com`). Mailgun
   shows you a few DNS records to add at wherever you bought your domain.
   *(While testing, Mailgun also gives you a free "sandbox" domain that can
   only email addresses you've added as "authorized recipients" — fine for a
   first test.)*
3. In Mailgun, copy your **Sending API key** and your **domain**.
4. Open `.env.local` and fill in:

   ```bash
   MAILGUN_API_KEY=your-sending-api-key
   MAILGUN_DOMAIN=mg.yourdomain.com
   MAILGUN_REGION=eu          # use "eu" if you picked the EU region, else leave blank
   MAILGUN_FROM=Lunaria <orders@mg.yourdomain.com>
   ORDER_NOTIFY_EMAIL=you@youremail.com   # where YOU receive orders
   ```

5. Save, restart (`npm run dev`), and place a test order on the site. You
   should receive the order email, and the customer address should receive the
   confirmation.

> Tip: until these are filled in, the site still works and still **saves**
> orders — it just skips sending email and notes that in the logs.

---

## 6. Publish it live on Vercel

1. Put this project on **GitHub** (a free private repo is fine). If you're
   unsure how, GitHub Desktop (<https://desktop.github.com>) makes it
   point-and-click.
2. Go to <https://vercel.com>, sign in with GitHub, and click
   **Add New → Project**, then import this repository.
3. Before clicking Deploy, open **Environment Variables** and add the same
   values from your `.env.local`:

   | Name                        | Value                                                  |
   | --------------------------- | ------------------------------------------------------ |
   | `SUPABASE_URL`              | `https://sbdgezhsmmumluaxzyhs.supabase.co`             |
   | `SUPABASE_ANON_KEY`         | `sb_publishable_IxYaMsdDZF0XQ62Y6xdQXQ_cd0Q9JOG`       |
   | `SUPABASE_SERVICE_ROLE_KEY` | *(your secret service_role key)*                       |
   | `MAILGUN_API_KEY`           | *(your Mailgun key)*                                   |
   | `MAILGUN_DOMAIN`            | *(your Mailgun domain)*                                |
   | `MAILGUN_REGION`            | `eu` *(or leave blank)*                                |
   | `MAILGUN_FROM`              | `Lunaria <orders@mg.yourdomain.com>`                   |
   | `ORDER_NOTIFY_EMAIL`        | *(your inbox)*                                          |

4. Click **Deploy**. After a minute you'll get a live web address like
   `lunaria.vercel.app`.
5. To use your own domain (e.g. `lunaria.bg`), open the project's
   **Settings → Domains** in Vercel and follow the steps.

Whenever you change something and push it to GitHub, Vercel re-publishes
automatically.

---

## 7. Where to find your orders

Every order is saved, even if an email ever fails. To see them:

➡️ <https://supabase.com/dashboard/project/sbdgezhsmmumluaxzyhs/editor>
→ open the **orders** table. Newest orders are at the top.

---

## 8. Keeping things safe (the short version)

- Your secret keys live only in `.env.local` (on your computer) and in
  Vercel's Environment Variables (on the server). They're never shown to
  visitors and never committed to GitHub.
- The order form is protected against spam (a hidden trap field, rate
  limiting, and strict checks on every field).
- Your database is locked down: the public can only read your active products;
  no one but your own server can read or write orders.

---

Need a change later? Just describe what you want and it can be adjusted.
Enjoy your shop! 💛
