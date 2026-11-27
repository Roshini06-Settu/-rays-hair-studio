import nodemailer from "nodemailer";

// Emails the owner when a booking is made. Does nothing if SMTP is not configured.
export async function notifyOwner(b) {
  if (!process.env.SMTP_HOST || !process.env.OWNER_EMAIL) return;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.OWNER_EMAIL,
    subject: `New booking ${b.ref}: ${b.customerName}`,
    text: [
      `Reference: ${b.ref}`,
      `Customer: ${b.customerName}`,
      `Phone: ${b.phone}`,
      `Email: ${b.email || "-"}`,
      `Service: ${b.serviceName}`,
      `Date: ${b.date}`,
      `Time: ${b.time}`,
      `Notes: ${b.notes || "-"}`,
      "",
      "Open the dashboard to confirm: /admin/dashboard",
    ].join("\n"),
  });
}
