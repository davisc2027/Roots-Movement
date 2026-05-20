import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6 pt-[120px] pb-20"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #d4e9f2 0%, #b8d4e4 45%, #8fb8d0 100%)",
      }}
    >
      {/* Soft glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -60%)",
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(255,248,230,0.28) 0%, transparent 70%)",
        }}
      />

      {/* Skyline */}
      <img
        src="/skyline.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full pointer-events-none select-none"
        style={{
          mixBlendMode: "multiply",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 60%, rgba(0,0,0,0.7) 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 60%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Logo */}
      <div
        className="relative z-10 mb-7 rounded-full"
        style={{ filter: "drop-shadow(0 4px 24px rgba(26,45,74,0.18))" }}
      >
        <Image
          src="/roots-logo.png"
          alt="Roots"
          width={210}
          height={210}
          className="rounded-full"
          priority
        />
      </div>

      {/* Heading */}
      <h1
        className="relative z-10 font-extrabold uppercase leading-none tracking-[20px] mb-3.5"
        style={{
          fontSize: "clamp(64px, 10vw, 108px)",
          color: "var(--navy)",
        }}
      >
        Roots
      </h1>

      <p
        className="relative z-10 text-sm uppercase tracking-[4px] font-medium mb-7"
        style={{ color: "rgba(26,45,74,0.6)" }}
      >
        Colossians 2:6–7
      </p>

      <p
        className="relative z-10 max-w-[520px] text-[17px] leading-[1.75] mb-12"
        style={{ color: "rgba(26,45,74,0.75)" }}
      >
        A hub for believers to grow, pray, and share their faith —
        <br />
        rooted and built up in Him.
      </p>

      <div className="relative z-10 flex gap-3.5 flex-wrap justify-center">
        <a
          href="#listen"
          className="px-8 py-3.5 rounded-[7px] text-[13px] font-semibold tracking-[2px] uppercase text-white transition-all duration-200 hover:-translate-y-0.5"
          style={{ background: "var(--navy)" }}
        >
          Listen Now
        </a>
        <a
          href="#connect"
          className="px-8 py-3.5 rounded-[7px] text-[13px] font-semibold tracking-[2px] uppercase transition-all duration-200 hover:-translate-y-0.5"
          style={{
            color: "var(--navy)",
            border: "2px solid rgba(26,45,74,0.35)",
          }}
        >
          Follow Along
        </a>
      </div>
    </section>
  );
}
