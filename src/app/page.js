import Link from "next/link";

export default function Home() {
  const services = ["Hair Extensions", "Hair Colouring", "Bridal Styling", "Hair Treatments"];
  return (
    <>
      <section className="hero" style={{
        backgroundImage: "linear-gradient(rgba(9,9,9,.78),rgba(9,9,9,.92)), url(/images/gallery-02.jpg)",
        backgroundSize: "cover", backgroundPosition: "center",
      }}>
        <div className="wrap">
          <p className="muted">Nanganallur · Chennai · Since 2011</p>
          <h1>Beauty begins with the details.</h1>
          <p style={{ maxWidth: 600, margin: "0 auto 28px" }}>
            Hair extensions, colouring and bridal styling with personal care and beautiful transformations.
          </p>
          <Link href="/booking" className="btn">Book an appointment</Link>
          <Link href="/services" className="btn ghost">Explore services</Link>
          <p className="muted" style={{ marginTop: 20 }}>Appointments mandatory</p>
        </div>
      </section>

      <section className="wrap" style={{ padding: "60px 20px" }}>
        <h2>Signature Services</h2>
        <div className="grid">
          {services.map((s) => (
            <Link key={s} href="/services" className="card" style={{ color: "var(--ivory)" }}>
              <h3 style={{ fontWeight: "normal", margin: "0 0 8px" }}>{s}</h3>
              <span className="muted">View details →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ padding: "0 20px 60px" }}>
        <h2>About the Studio</h2>
        <p className="muted">
          [Placeholder - owner to provide the studio story.]
        </p>
        <Link href="/gallery" className="btn ghost">See the gallery</Link>
      </section>
    </>
  );
}
