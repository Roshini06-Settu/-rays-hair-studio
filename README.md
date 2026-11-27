# Ray's Hair Studio website

## Where to log in
- Owner dashboard: http://localhost:3000/admin/login (or your live site address + /admin/login)
- Email: the value of ADMIN_EMAIL in your .env file (meetanuram@gmail.com)
- Password: the value of ADMIN_PASSWORD in your .env file. You choose it. The seed command sets it.
- Keep .env private. Don't share it or upload it to GitHub.

## Setup (Windows, VS Code)
1. Install Node.js 20.9+.
2. Create a free MongoDB Atlas database (cloud.mongodb.com). Copy its connection string.
3. Copy `.env.example` to `.env`. Fill in DATABASE_URL, SESSION_SECRET, ADMIN_PASSWORD. For owner email alerts, fill in the SMTP_* and OWNER_EMAIL lines.
4. In the terminal inside this folder, run:
   - `npm install`
   - `npx prisma db push`
   - `npm run db:seed`
   - `npm run dev`
5. Open http://localhost:3000.

## Owner email alerts
Gmail needs a 16-character App Password. In your Google account, turn on 2-Step Verification, then create an App Password, and put it in SMTP_PASS. Without this, bookings still save, but no email is sent.

## Placeholders to replace
- Studio story, service descriptions and prices.
- Business hours.
- Award and client-count claims from Instagram. Add them only after the owner confirms.

## Not yet included
WhatsApp alerts, Razorpay payments, Cloudinary uploads, products/cart, combos, offers, staff management.
