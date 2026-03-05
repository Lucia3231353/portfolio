type ProjectLink = { label: string; href: string };
type Project = {
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    title: "Garden Shop (In Progress)",
    description:
      "React e-commerce demo with product listing, filters and cart.",
    tags: ["React", "TypeScript"],
    links: [
      { label: "Repo", href: "#" },
      { label: "Live", href: "#" },
    ],
  },
  {
    title: "Portfoloo Website",
    description:
      "Personal portflio built with Vite + React and deployed on Vercel.",
    tags: ["Vite", "React"],
    links: [
      { label: "Repo", href: "#" },
      { label: "Live", href: "#" },
    ],
  },
];

export default function Projects() {
  return (
    <section
      style={{
        padding: "48px 24px",
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          fontSize: 28,
        }}
      >
        Projects
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
        <div
          style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12 }}
        >
          <h3 style={{ margin: 0 }}>Garden Shop (In Progess)</h3>
          <p style={{ opacity: 0.8 }}>
            React e-commerce demo with product listing, filters and cart.
          </p>

          {projects.map((p) => (
            <div style={{ display: "flex", gap: 12 }}>
              {p.links.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
