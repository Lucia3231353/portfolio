const items = [
  { label: "About", href: "#about" },
  { lable: "Skills", href: "#skills" },
  { lable: "Projents", href: "projects" },
  { lable: "Contact", href: "contact" },
];

export default function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#top"
          style={{ fontWeight: 700, color: "#11827", textDecoration: "none" }}
        >
          Luaia
        </a>

        <nav style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              style={{ color: "#11827", textDecoration: "none", fontSize: 14 }}
            >
              {it.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
