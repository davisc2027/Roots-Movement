const pillars = [
  { icon: "📖", title: "Word of God", body: "Every resource points back to Scripture." },
  { icon: "🙏", title: "Prayer", body: "Corporate and personal prayer at the center." },
  { icon: "🌱", title: "Growth", body: "Resources for new and seasoned believers alike." },
  { icon: "✝️", title: "Sharing Faith", body: "Equipping believers to carry the gospel." },
];

export default function About() {
  return (
    <section id="about" style={{ background: "var(--navy)" }} className="py-24 px-12">
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        {/* Text */}
        <div>
          <p className="text-[11px] tracking-[4px] uppercase font-semibold mb-2.5"
            style={{ color: "var(--blue-light)" }}>
            What is Roots
          </p>
          <h2
            className="font-bold leading-[1.2] mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "#fff" }}
          >
            Anchored in the Word.<br />Connected to community.
          </h2>
          <p className="text-base leading-[1.8] max-w-[600px]"
            style={{ color: "rgba(255,255,255,0.65)" }}>
            Roots is a ministry movement built on the truth of Colossians 2:6–7 — that
            just as we received Christ Jesus as Lord, we are to walk in him, rooted and
            built up. This is a place for believers at every stage to find content,
            community, and a path forward in faith.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-2 gap-5">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-[14px] p-6"
              style={{
                background: "rgba(255,255,255,0.055)",
                border: "1px solid rgba(255,255,255,0.09)",
              }}
            >
              <div className="text-[22px] mb-2.5">{p.icon}</div>
              <h4 className="text-white text-sm font-semibold mb-1.5">{p.title}</h4>
              <p className="text-[13px] leading-[1.6]" style={{ color: "rgba(255,255,255,0.5)" }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
