import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Services",
  description: "Hair extensions, colouring, bridal styling and treatments at Ray's Hair Studio, Nanganallur, Chennai.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return (
    <section className="wrap" style={{ padding: "50px 20px" }}>
      <h1>Our Services</h1>
      <div className="grid">
        {services.map((s) => (
          <div className="card" key={s.id}>
            <h3 style={{ fontWeight: "normal", color: "var(--gold)", margin: "0 0 8px" }}>{s.name}</h3>
            <p className="muted">{s.description}</p>
            <p>{s.price ? `₹${Number(s.price).toLocaleString("en-IN")}` : "Price on request"}</p>
            <Link href="/booking" className="btn">Book now</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
