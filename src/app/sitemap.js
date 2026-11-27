const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap() {
  return ["", "/services", "/gallery", "/booking", "/contact"].map((path) => ({
    url: base + path,
    lastModified: new Date(),
  }));
}
