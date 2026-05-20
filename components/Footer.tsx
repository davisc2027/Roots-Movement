export default function Footer() {
  return (
    <footer className="py-12 px-12 text-center" style={{ background: "#111d2e" }}>
      <div className="text-xl font-extrabold tracking-[8px] uppercase text-white mb-1.5">
        Roots
      </div>
      <div
        className="text-[12px] tracking-[2.5px] mb-6"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        Colossians 2:6–7
      </div>
      <ul className="flex gap-7 justify-center list-none mb-7">
        {["About", "Listen", "Connect"].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="footer-link text-[12px] tracking-[1.5px] uppercase transition-colors duration-200"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.18)" }}>
        © {new Date().getFullYear()} Roots Movement. All rights reserved.
      </p>
      <style>{`
        .footer-link { color: rgba(255,255,255,0.4); text-decoration: none; }
        .footer-link:hover { color: rgba(255,255,255,0.85); }
      `}</style>
    </footer>
  );
}
