"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type Template = "flyer" | "card";

interface FlyerFields {
  studyName: string;
  topic: string;
  host: string;
  date: string;
  time: string;
  location: string;
  contact: string;
}

interface CardFields {
  name: string;
  phone: string;
  email: string;
  community: string;
}

const defaultFlyer: FlyerFields = {
  studyName: "Wednesday Night Bible Study",
  topic: "Colossians: Rooted in Christ",
  host: "Your Name",
  date: "Every Wednesday",
  time: "7:00 PM",
  location: "123 Main Street, San Antonio TX",
  contact: "your@email.com",
};

const defaultCard: CardFields = {
  name: "Your Name",
  phone: "(210) 555-0000",
  email: "your@email.com",
  community: "Roots Community",
};

export default function TemplateEditor() {
  const [tab, setTab] = useState<Template>("flyer");
  const [flyer, setFlyer] = useState<FlyerFields>(defaultFlyer);
  const [card, setCard] = useState<CardFields>(defaultCard);
  const [downloading, setDownloading] = useState(false);

  const flyerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  async function download() {
    setDownloading(true);
    const target = tab === "flyer" ? flyerRef.current : cardRef.current;
    if (!target) return;

    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;

      const canvas = await html2canvas(target, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
      });

      const imgData = canvas.toDataURL("image/png");

      if (tab === "flyer") {
        const pdf = new jsPDF({ orientation: "portrait", unit: "in", format: "letter" });
        pdf.addImage(imgData, "PNG", 0, 0, 8.5, 11);
        pdf.save("roots-bible-study-flyer.pdf");
      } else {
        // Business card: 3.5 x 2 inches
        const pdf = new jsPDF({ orientation: "landscape", unit: "in", format: [3.5, 2] });
        pdf.addImage(imgData, "PNG", 0, 0, 3.5, 2);
        pdf.save("roots-bible-study-card.pdf");
      }
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Tab switcher */}
      <div className="flex gap-2 mb-10">
        {(["flyer", "card"] as Template[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-6 py-2.5 rounded-full text-[13px] font-semibold tracking-[1.5px] uppercase transition-all duration-200"
            style={{
              background: tab === t ? "var(--navy)" : "transparent",
              color: tab === t ? "#fff" : "var(--navy)",
              border: "2px solid var(--navy)",
            }}
          >
            {t === "flyer" ? "Event Flyer" : "Business Card"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* ── FORM ── */}
        <div>
          <h3 className="text-lg font-bold mb-6" style={{ color: "var(--navy)" }}>
            Customize Your {tab === "flyer" ? "Flyer" : "Card"}
          </h3>

          {tab === "flyer" ? (
            <div className="flex flex-col gap-4">
              {(
                [
                  ["studyName", "Study / Event Name"],
                  ["topic", "Topic or Book"],
                  ["host", "Hosted By"],
                  ["date", "Date"],
                  ["time", "Time"],
                  ["location", "Location / Address"],
                  ["contact", "Contact (phone or email)"],
                ] as [keyof FlyerFields, string][]
              ).map(([key, label]) => (
                <div key={key}>
                  <label
                    className="block text-[11px] tracking-[2px] uppercase font-semibold mb-1.5"
                    style={{ color: "rgba(26,45,74,0.55)" }}
                  >
                    {label}
                  </label>
                  <input
                    type="text"
                    value={flyer[key]}
                    onChange={(e) => setFlyer({ ...flyer, [key]: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "#fff",
                      border: "1.5px solid rgba(26,45,74,0.15)",
                      color: "var(--navy)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--blue-mid)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(26,45,74,0.15)")}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {(
                [
                  ["name", "Your Name"],
                  ["phone", "Phone Number"],
                  ["email", "Email Address"],
                  ["community", "Church or Community"],
                ] as [keyof CardFields, string][]
              ).map(([key, label]) => (
                <div key={key}>
                  <label
                    className="block text-[11px] tracking-[2px] uppercase font-semibold mb-1.5"
                    style={{ color: "rgba(26,45,74,0.55)" }}
                  >
                    {label}
                  </label>
                  <input
                    type="text"
                    value={card[key]}
                    onChange={(e) => setCard({ ...card, [key]: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "#fff",
                      border: "1.5px solid rgba(26,45,74,0.15)",
                      color: "var(--navy)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--blue-mid)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(26,45,74,0.15)")}
                  />
                </div>
              ))}
            </div>
          )}

          <button
            onClick={download}
            disabled={downloading}
            className="mt-8 w-full py-4 rounded-xl text-[13px] font-bold tracking-[2px] uppercase text-white transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60"
            style={{ background: "var(--navy)" }}
          >
            {downloading ? "Generating PDF…" : `Download ${tab === "flyer" ? "Flyer" : "Card"} PDF`}
          </button>

          <p className="text-[11px] text-center mt-3" style={{ color: "rgba(26,45,74,0.4)" }}>
            Free to download, print, and share.
          </p>
        </div>

        {/* ── PREVIEW ── */}
        <div>
          <h3 className="text-lg font-bold mb-6" style={{ color: "var(--navy)" }}>
            Preview
          </h3>

          {tab === "flyer" ? (
            /* Flyer preview — 8.5:11 ratio */
            <div
              ref={flyerRef}
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: "8.5 / 11",
                background: "linear-gradient(160deg, #d4e9f2 0%, #b8d4e4 50%, #8fb8d0 100%)",
                fontFamily: "'Inter', sans-serif",
                borderRadius: "12px",
                boxShadow: "0 12px 60px rgba(26,45,74,0.18)",
              }}
            >
              {/* Header band */}
              <div
                className="w-full flex flex-col items-center justify-center py-[6%] px-[8%]"
                style={{ background: "rgba(26,45,74,0.92)" }}
              >
                <Image
                  src="/roots-logo.png"
                  alt="Roots"
                  width={80}
                  height={80}
                  className="rounded-full mb-3"
                />
                <div
                  className="text-white font-extrabold tracking-[6px] uppercase"
                  style={{ fontSize: "clamp(14px, 3.5vw, 28px)" }}
                >
                  Roots
                </div>
                <div
                  className="tracking-[3px] uppercase"
                  style={{ fontSize: "clamp(7px, 1.5vw, 11px)", color: "rgba(255,255,255,0.5)", marginTop: 4 }}
                >
                  Colossians 2:6–7
                </div>
              </div>

              {/* Body */}
              <div className="px-[10%] py-[7%] flex flex-col gap-[4%]">
                <div>
                  <div
                    style={{
                      fontSize: "clamp(6px, 1.2vw, 10px)",
                      color: "rgba(26,45,74,0.5)",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      fontWeight: 600,
                      marginBottom: "2%",
                    }}
                  >
                    You're Invited
                  </div>
                  <div
                    style={{
                      fontSize: "clamp(14px, 3vw, 26px)",
                      fontWeight: 800,
                      color: "#1a2d4a",
                      lineHeight: 1.2,
                    }}
                  >
                    {flyer.studyName}
                  </div>
                  <div
                    style={{
                      fontSize: "clamp(9px, 1.8vw, 14px)",
                      color: "rgba(26,45,74,0.65)",
                      marginTop: "1.5%",
                      fontStyle: "italic",
                    }}
                  >
                    {flyer.topic}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: 1.5, background: "rgba(26,45,74,0.12)", width: "100%" }} />

                {/* Details */}
                <div className="flex flex-col" style={{ gap: "3%" }}>
                  {[
                    { icon: "📅", label: "Date", value: flyer.date },
                    { icon: "🕖", label: "Time", value: flyer.time },
                    { icon: "📍", label: "Location", value: flyer.location },
                    { icon: "👤", label: "Hosted by", value: flyer.host },
                    { icon: "✉️", label: "Contact", value: flyer.contact },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="flex items-start" style={{ gap: "3%" }}>
                      <span style={{ fontSize: "clamp(8px, 1.5vw, 13px)", flexShrink: 0, marginTop: 1 }}>{icon}</span>
                      <div>
                        <span
                          style={{
                            fontSize: "clamp(5px, 1vw, 8px)",
                            color: "rgba(26,45,74,0.45)",
                            letterSpacing: "2px",
                            textTransform: "uppercase",
                            fontWeight: 600,
                            display: "block",
                          }}
                        >
                          {label}
                        </span>
                        <span
                          style={{
                            fontSize: "clamp(8px, 1.5vw, 13px)",
                            color: "#1a2d4a",
                            fontWeight: 600,
                          }}
                        >
                          {value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div style={{ height: 1.5, background: "rgba(26,45,74,0.12)", width: "100%" }} />

                {/* Verse */}
                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontSize: "clamp(7px, 1.3vw, 10px)",
                      color: "rgba(26,45,74,0.55)",
                      fontStyle: "italic",
                      lineHeight: 1.6,
                    }}
                  >
                    "So then, just as you received Christ Jesus as Lord, continue to live your
                    lives in him, rooted and built up in him…"
                  </p>
                  <p
                    style={{
                      fontSize: "clamp(5px, 1vw, 8px)",
                      color: "rgba(26,45,74,0.35)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      marginTop: "1%",
                    }}
                  >
                    Colossians 2:6–7
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Business card preview — 3.5:2 ratio */
            <div className="flex flex-col items-center gap-6">
              <div
                ref={cardRef}
                className="relative w-full overflow-hidden"
                style={{
                  maxWidth: 420,
                  aspectRatio: "3.5 / 2",
                  background: "linear-gradient(135deg, #1a2d4a 0%, #2a3f60 60%, #3a5278 100%)",
                  fontFamily: "'Inter', sans-serif",
                  borderRadius: "10px",
                  boxShadow: "0 12px 48px rgba(26,45,74,0.28)",
                  padding: "6%",
                  display: "flex",
                  alignItems: "center",
                  gap: "6%",
                }}
              >
                {/* Logo */}
                <Image
                  src="/roots-logo.png"
                  alt="Roots"
                  width={60}
                  height={60}
                  className="rounded-full flex-shrink-0"
                  style={{ opacity: 0.95 }}
                />

                {/* Divider */}
                <div style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.15)" }} />

                {/* Info */}
                <div className="flex flex-col" style={{ gap: "6%" }}>
                  <div>
                    <div
                      style={{
                        fontSize: "clamp(10px, 2.2vw, 15px)",
                        fontWeight: 800,
                        color: "#fff",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {card.name}
                    </div>
                    <div
                      style={{
                        fontSize: "clamp(6px, 1.2vw, 8px)",
                        color: "rgba(255,255,255,0.45)",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        marginTop: "2%",
                      }}
                    >
                      {card.community}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4%" }}>
                    {[card.phone, card.email].filter(Boolean).map((val) => (
                      <div
                        key={val}
                        style={{
                          fontSize: "clamp(7px, 1.4vw, 10px)",
                          color: "rgba(255,255,255,0.7)",
                        }}
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      fontSize: "clamp(5px, 1vw, 7px)",
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                    }}
                  >
                    rootsmovement.org
                  </div>
                </div>
              </div>
              <p className="text-[12px] text-center" style={{ color: "rgba(26,45,74,0.45)" }}>
                Print on standard business card stock (3.5" × 2")
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
