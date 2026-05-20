export default function VerseBanner() {
  return (
    <div style={{ background: "var(--navy)" }} className="py-[72px] px-12 text-center">
      <p
        className="italic font-light max-w-[720px] mx-auto mb-3 leading-[1.7]"
        style={{
          fontSize: "clamp(18px, 2.5vw, 26px)",
          color: "rgba(255,255,255,0.88)",
          letterSpacing: "0.3px",
        }}
      >
        "So then, just as you received Christ Jesus as Lord, continue to live your lives
        in him, rooted and built up in him, strengthened in the faith as you were taught,
        and overflowing with thankfulness."
      </p>
      <p className="text-[13px] tracking-[3px] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>
        Colossians 2:6–7
      </p>
    </div>
  );
}
