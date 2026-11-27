export const metadata = {
  title: "Contact",
  description: "Contact Ray's Hair Studio, 26th Street, Thillai Ganga Nagar, Nanganallur, Chennai 600061, by phone, WhatsApp or email.",
};

export default function Contact() {
  return (
    <section className="wrap" style={{ padding: "50px 20px" }}>
      <h1>Contact Us</h1>
      <div className="card" style={{ maxWidth: 560 }}>
        <p><strong>Phone:</strong> <a href="tel:+919884886005">+91 98848 86005</a></p>
        <p><strong>WhatsApp:</strong> <a href="https://wa.me/919884886005" target="_blank" rel="noopener noreferrer">Message us</a></p>
        <p><strong>Email:</strong> <a href="mailto:meetanuram@gmail.com">meetanuram@gmail.com</a></p>
        <p><strong>Instagram:</strong> <a href="https://www.instagram.com/rays_hairstudio_nanganallur/" target="_blank" rel="noopener noreferrer">@rays_hairstudio_nanganallur</a></p>
        <p><strong>Address:</strong> 26th Street, Thillai Ganga Nagar, Nanganallur, Chennai 600061, Tamil Nadu</p>
        <p className="muted">Appointments mandatory. [Placeholder - owner to add business hours]</p>
        <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Ray%27s+Hair+Studio+26th+Street+Thillai+Ganga+Nagar+Nanganallur+Chennai" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </div>
    </section>
  );
}
