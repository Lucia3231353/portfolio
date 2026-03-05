export default function Contact() {
  return (
    <section style={{ padding: "48px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontSize: 28, marginBottom: 16 }}>Contact</h2>
        <p style={{ margin: "0 0 12px", color: "#4b5563" }}>
          Feel free to reach out for opporuntities or collaboration.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="mailto:youremail@example.com" style={{ color: "#111827" }}>
            Email
          </a>
          <a
            href="https://github.com/yourname"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#111827" }}
          >
            GitHub
          </a>
          <a
            href="https://wwww.linkedin.com/in/yourname"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#111827" }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
