const skills = [
  { title: "Frontend", items: ["React", "Typescript", "JavaScript"] },
  { title: "UI", items: ["HTML", "CSS", "responsibe Layout"] },
  { title: "Tools", items: ["Git/GitHub", "Vite", "Vercel"] },
];

export default function Skills() {
  return (
    <section style={{ padding: "48px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontSize: 28, marginBottom: 16 }}>Skills</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat( auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {skills.map((group) => (
            <div
              key={group.title}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <h3 style={{ margin: "0 0 12px", fontSize: 18 }}>
                {group.title}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, color: "4b5563" }}>
                {group.items.map((item) => (
                  <li key={item} style={{ marginBottom: 6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
