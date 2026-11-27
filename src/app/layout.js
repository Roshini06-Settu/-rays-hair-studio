import "./globals.css";
import Link from "next/link";

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Ray's Hair Studio | Hair Extensions in Nanganallur, Chennai",
    template: "%s | Ray's Hair Studio",
  },
  description:
    "Hair extensions, colouring and bridal styling at Ray's Hair Studio, Nanganallur, Chennai. Book your appointment online.",
  openGraph: {
    title: "Ray's Hair Studio, Nanganallur",
    description: "Premium hair studio in Nanganallur, Chennai.",
    url: site,
    siteName: "Ray's Hair Studio",
    locale: "en_IN",
    type: "website",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Ray's Hair Studio",
  url: site,
  telephone: "+91 98848 86005",
  email: "meetanuram@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nanganallur",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: ["https://www.instagram.com/rays_hairstudio_nanganallur/"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="nav">
          <div className="wrap">
            <Link href="/" className="logo">RAY&apos;S HAIR STUDIO</Link>
            <nav>
              <Link href="/services">Services</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/booking">Book</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <p>Ray&apos;s Hair Studio · Nanganallur, Chennai, Tamil Nadu</p>
            <p>
              <a href="tel:+919884886005">+91 98848 86005</a> ·{" "}
              <a href="mailto:meetanuram@gmail.com">meetanuram@gmail.com</a> ·{" "}
              <a href="https://www.instagram.com/rays_hairstudio_nanganallur/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </p>
            <p>© {new Date().getFullYear()} Ray&apos;s Hair Studio</p>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
