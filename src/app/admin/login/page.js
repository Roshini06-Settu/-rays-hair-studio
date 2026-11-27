"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(f),
    });
    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      setError((await res.json()).error || "Login failed");
    }
  }

  return (
    <section className="wrap" style={{ padding: "60px 20px" }}>
      <form onSubmit={onSubmit} className="card" style={{ maxWidth: 380, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.8rem" }}>Owner Login</h1>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button className="btn">Log in</button>
        {error && <p className="msg-err">{error}</p>}
      </form>
    </section>
  );
}
