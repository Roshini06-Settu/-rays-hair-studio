import fs from "fs";
import path from "path";

export const metadata = {
  title: "Gallery",
  description: "Hair extension transformations, bridal styling and the salon at Ray's Hair Studio, Nanganallur, Chennai.",
};

export default function Gallery() {
  const dir = path.join(process.cwd(), "public", "images");
  const files = fs.readdirSync(dir).filter((f) => f.startsWith("gallery-")).sort();
  return (
    <section className="wrap" style={{ padding: "50px 20px" }}>
      <h1>Gallery</h1>
      <p className="muted">Hair extension transformations and our studio.</p>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
        {files.map((f, i) => (
          <img key={f} src={`/images/${f}`} alt={`Ray's Hair Studio, Nanganallur: photo ${i + 1}`} loading="lazy"
            style={{ width: "100%", height: "auto", display: "block", border: "1px solid #2a2a2a" }} />
        ))}
      </div>
    </section>
  );
}
