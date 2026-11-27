"use client";
import { useState } from "react";

export default function BookingForm({ services }) {
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    const form = e.currentTarget;
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    const f = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(f),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) {
      setStatus({ ok: true, text: `Booking saved. Your reference number is ${data.ref}. We will confirm with you by phone or WhatsApp.` });
      form.reset();
    } else {
      setStatus({ ok: false, text: data.error || "Something went wrong. Please try again." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="card" style={{ maxWidth: 560 }}>
      <label>Full name<input name="customerName" required minLength={2} /></label>
      <label>Phone / WhatsApp<input name="phone" required placeholder="+91 98765 43210" /></label>
      <label>Email (optional)<input name="email" type="email" /></label>
      <label>Service
        <select name="serviceId" required defaultValue="">
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <label>Preferred date<input name="date" type="date" required /></label>
      <label>Preferred time<input name="time" type="time" required /></label>
      <label>Notes<textarea name="notes" rows={3} /></label>
      <p className="muted">Payment: Pay at Salon.</p>
      <button className="btn" disabled={busy}>{busy ? "Sending..." : "Request booking"}</button>
      {status && <p className={status.ok ? "msg-ok" : "msg-err"}>{status.text}</p>}
    </form>
  );
}
