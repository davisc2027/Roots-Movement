"use client";

import { useRef, useState, useEffect } from "react";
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

/* ── Shared input styling ── */
function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label
        className="block text-[11px] tracking-[2px] uppercase font-semibold mb-1.5"
        style={{ color: "rgba(26,45,74,0.5)" }}
      >
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
        style={{
          background: "#fff",
          border: "1.5px solid rgba(26,45,74,0.15)",
          color: "#1a2d4a",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "#7aaec8")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(26,45,74,0.15)")}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   DETAIL ICONS — inline SVG, navy monochrome
───────────────────────────────────────── */

function DetailIcon({
  label,
  size = 18,
  color = "rgba(26,45,74,0.65)",
}: {
  label: string;
  size?: number | string;
  color?: string;
}) {
  const p = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    style: { width: size, height: size, display: "block", flexShrink: 0 },
  };
  switch (label) {
    case "Date":
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "Time":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 14" />
        </svg>
      );
    case "Location":
      return (
        <svg {...p}>
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      );
    case "Hosted By":
      return (
        <svg {...p}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "Contact":
      return (
        <svg {...p}>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    default:
      return null;
  }
}

/* ─────────────────────────────────────────
   HIDDEN PRINT TARGETS — captured by html2canvas
   Fixed px dimensions = exact print output
───────────────────────────────────────── */

function FlyerPrint({
  f,
  printRef,
  qr,
}: {
  f: FlyerFields;
  printRef: React.RefObject<HTMLDivElement | null>;
  qr: string;
}) {
  // 816 × 1056 px = 8.5 × 11 in @ 96 dpi
  return (
    <div
      ref={printRef}
      style={{
        position: "absolute",
        left: -9999,
        top: -9999,
        width: 816,
        height: 1056,
        fontFamily: "'Inter', Arial, sans-serif",
        background: "#c8dfe8",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#1a2d4a",
          padding: "40px 60px 36px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/roots-logo.png"
          alt="Roots"
          width={96}
          height={96}
          style={{ borderRadius: "50%", display: "block" }}
        />
        <div
          style={{
            color: "#fff",
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 10,
            textTransform: "uppercase",
          }}
        >
          Roots
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          Colossians 2:6–7
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "52px 68px", display: "flex", flexDirection: "column", gap: 0 }}>
        {/* You're invited tag */}
        <div
          style={{
            color: "rgba(26,45,74,0.45)",
            fontSize: 10,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: 14,
          }}
        >
          You're Invited
        </div>

        {/* Study name */}
        <div
          style={{
            color: "#1a2d4a",
            fontSize: 36,
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: 10,
          }}
        >
          {f.studyName}
        </div>

        {/* Topic */}
        <div
          style={{
            color: "rgba(26,45,74,0.6)",
            fontSize: 16,
            fontStyle: "italic",
            marginBottom: 36,
          }}
        >
          {f.topic}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(26,45,74,0.15)", marginBottom: 36 }} />

        {/* Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {[
            ["Date", f.date],
            ["Time", f.time],
            ["Location", f.location],
            ["Hosted By", f.host],
            ["Contact", f.contact],
          ].map(([label, value]) => (
            <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ marginTop: 12, flexShrink: 0 }}>
                <DetailIcon label={label} size={18} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <div
                  style={{
                    color: "rgba(26,45,74,0.4)",
                    fontSize: 10,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    fontWeight: 700,
                  }}
                >
                  {label}
                </div>
                <div style={{ color: "#1a2d4a", fontSize: 16, fontWeight: 600 }}>
                  {value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(26,45,74,0.15)", margin: "40px 0 32px" }} />

        {/* Verse + QR row */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
          <div style={{ flex: 1, textAlign: "left" }}>
            <div
              style={{
                color: "rgba(26,45,74,0.55)",
                fontSize: 12,
                fontStyle: "italic",
                lineHeight: 1.75,
                marginBottom: 8,
              }}
            >
              "So then, just as you received Christ Jesus as Lord, continue to live your lives in him,
              rooted and built up in him, strengthened in the faith as you were taught…"
            </div>
            <div
              style={{
                color: "rgba(26,45,74,0.3)",
                fontSize: 10,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              Colossians 2:6–7
            </div>
          </div>
          {qr && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="QR code" width={80} height={80} style={{ borderRadius: 6 }} />
              <div style={{ color: "rgba(26,45,74,0.3)", fontSize: 8, letterSpacing: 2, textTransform: "uppercase" }}>
                rootsmovement.org
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CardPrint({
  c,
  printRef,
  qr,
}: {
  c: CardFields;
  printRef: React.RefObject<HTMLDivElement | null>;
  qr: string;
}) {
  // 336 × 192 px = 3.5 × 2 in @ 96 dpi
  return (
    <div
      ref={printRef}
      style={{
        position: "absolute",
        left: -9999,
        top: -9999,
        width: 336,
        height: 192,
        fontFamily: "'Inter', Arial, sans-serif",
        background: "linear-gradient(135deg, #1a2d4a 0%, #2a3f60 60%, #3a5278 100%)",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 20,
        overflow: "hidden",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/roots-logo.png"
        alt="Roots"
        width={64}
        height={64}
        style={{ borderRadius: "50%", flexShrink: 0 }}
      />
      <div style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.15)", margin: "20px 0" }} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <div>
          <div style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>{c.name}</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", marginTop: 3 }}>
            {c.community}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {[c.phone, c.email].filter(Boolean).map((v) => (
            <div key={v} style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>{v}</div>
          ))}
        </div>
        <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 8, letterSpacing: 2, textTransform: "uppercase" }}>
          rootsmovement.org
        </div>
      </div>
      {qr && (
        <div style={{ flexShrink: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qr} alt="QR" width={52} height={52} style={{ borderRadius: 4, opacity: 0.85 }} />
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   VISIBLE PREVIEW (responsive, for the UI)
───────────────────────────────────────── */

function FlyerPreview({ f, qr }: { f: FlyerFields; qr: string }) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        aspectRatio: "8.5 / 11",
        background: "linear-gradient(160deg, #d4e9f2 0%, #b8d4e4 50%, #8fb8d0 100%)",
        fontFamily: "'Inter', sans-serif",
        borderRadius: 12,
        boxShadow: "0 12px 60px rgba(26,45,74,0.18)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "rgba(26,45,74,0.92)",
          padding: "5% 8% 4%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2%",
        }}
      >
        <Image src="/roots-logo.png" alt="Roots" width={72} height={72} className="rounded-full" />
        <div style={{ color: "#fff", fontWeight: 800, letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "clamp(12px,3vw,22px)" }}>
          Roots
        </div>
        <div style={{ color: "rgba(255,255,255,0.45)", letterSpacing: "0.25em", textTransform: "uppercase", fontSize: "clamp(6px,1.2vw,9px)" }}>
          Colossians 2:6–7
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "5% 8%", display: "flex", flexDirection: "column", gap: "3%" }}>
        <div style={{ color: "rgba(26,45,74,0.45)", fontSize: "clamp(5px,1vw,8px)", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>
          You're Invited
        </div>
        <div style={{ color: "#1a2d4a", fontSize: "clamp(12px,2.8vw,22px)", fontWeight: 800, lineHeight: 1.2 }}>{f.studyName}</div>
        <div style={{ color: "rgba(26,45,74,0.6)", fontSize: "clamp(7px,1.4vw,11px)", fontStyle: "italic" }}>{f.topic}</div>
        <div style={{ height: 1, background: "rgba(26,45,74,0.15)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "2%" }}>
          {[["Date", f.date], ["Time", f.time], ["Location", f.location], ["Hosted By", f.host], ["Contact", f.contact]].map(([label, value]) => (
            <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: "2%" }}>
              <div style={{ marginTop: "0.15em", flexShrink: 0 }}>
                <DetailIcon label={label} size="clamp(8px,1.4vw,12px)" />
              </div>
              <div>
                <div style={{ color: "rgba(26,45,74,0.4)", fontSize: "clamp(4px,0.8vw,7px)", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700 }}>{label}</div>
                <div style={{ color: "#1a2d4a", fontSize: "clamp(7px,1.4vw,11px)", fontWeight: 600 }}>{value}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 1, background: "rgba(26,45,74,0.15)" }} />
        <div style={{ display: "flex", alignItems: "flex-end", gap: "3%" }}>
          <div style={{ flex: 1, color: "rgba(26,45,74,0.5)", fontSize: "clamp(5px,0.9vw,8px)", fontStyle: "italic", lineHeight: 1.7 }}>
            "…rooted and built up in him, strengthened in the faith…" — Col 2:6–7
          </div>
          {qr && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1%", flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="QR" style={{ width: "clamp(28px,5vw,42px)", height: "clamp(28px,5vw,42px)", borderRadius: 3 }} />
              <div style={{ color: "rgba(26,45,74,0.3)", fontSize: "clamp(4px,0.7vw,6px)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                rootsmovement.org
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CardPreview({ c, qr }: { c: CardFields; qr: string }) {
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <div
        style={{
          aspectRatio: "3.5 / 2",
          background: "linear-gradient(135deg, #1a2d4a 0%, #2a3f60 60%, #3a5278 100%)",
          borderRadius: 10,
          boxShadow: "0 12px 48px rgba(26,45,74,0.28)",
          display: "flex",
          alignItems: "center",
          padding: "0 6%",
          gap: "5%",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <Image src="/roots-logo.png" alt="Roots" width={56} height={56} className="rounded-full flex-shrink-0" />
        <div style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.15)", margin: "14% 0" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8%" }}>
          <div>
            <div style={{ color: "#fff", fontSize: "clamp(10px,2vw,14px)", fontWeight: 800 }}>{c.name}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "clamp(5px,1vw,8px)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 3 }}>{c.community}</div>
          </div>
          <div>
            {[c.phone, c.email].filter(Boolean).map((v) => (
              <div key={v} style={{ color: "rgba(255,255,255,0.7)", fontSize: "clamp(7px,1.3vw,10px)" }}>{v}</div>
            ))}
          </div>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "clamp(5px,0.9vw,7px)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            rootsmovement.org
          </div>
        </div>
        {qr && (
          <div style={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt="QR" style={{ width: "clamp(28px,6vw,44px)", height: "clamp(28px,6vw,44px)", borderRadius: 3, opacity: 0.8 }} />
          </div>
        )}
      </div>
      <p className="text-[12px] text-center mt-3" style={{ color: "rgba(26,45,74,0.4)" }}>
        Print on standard business card stock (3.5" × 2")
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN EDITOR
───────────────────────────────────────── */

export default function TemplateEditor() {
  const [tab, setTab] = useState<Template>("flyer");
  const [flyer, setFlyer] = useState<FlyerFields>(defaultFlyer);
  const [card, setCard] = useState<CardFields>(defaultCard);
  const [downloading, setDownloading] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const flyerPrintRef = useRef<HTMLDivElement>(null);
  const cardPrintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    import("qrcode").then((QRCode) => {
      QRCode.default.toDataURL("https://rootsmovement.org", {
        width: 160,
        margin: 1,
        color: { dark: "#1a2d4a", light: "#c8dfe8" },
      }).then(setQrDataUrl);
    });
  }, []);

  async function download() {
    setDownloading(true);
    const target = tab === "flyer" ? flyerPrintRef.current : cardPrintRef.current;
    if (!target) { setDownloading(false); return; }

    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;

      const canvas = await html2canvas(target, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");

      if (tab === "flyer") {
        const pdf = new jsPDF({ orientation: "portrait", unit: "in", format: "letter" });
        pdf.addImage(imgData, "PNG", 0, 0, 8.5, 11);
        pdf.save("roots-bible-study-flyer.pdf");
      } else {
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
      {/* Hidden print targets */}
      <FlyerPrint f={flyer} printRef={flyerPrintRef} qr={qrDataUrl} />
      <CardPrint c={card} printRef={cardPrintRef} qr={qrDataUrl} />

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
        {/* Form */}
        <div>
          <h3 className="text-lg font-bold mb-6" style={{ color: "var(--navy)" }}>
            Customize Your {tab === "flyer" ? "Flyer" : "Card"}
          </h3>

          <div className="flex flex-col gap-4">
            {tab === "flyer" ? (
              <>
                <Field label="Study / Event Name" value={flyer.studyName} onChange={(v) => setFlyer({ ...flyer, studyName: v })} />
                <Field label="Topic or Book" value={flyer.topic} onChange={(v) => setFlyer({ ...flyer, topic: v })} />
                <Field label="Hosted By" value={flyer.host} onChange={(v) => setFlyer({ ...flyer, host: v })} />
                <Field label="Date" value={flyer.date} onChange={(v) => setFlyer({ ...flyer, date: v })} />
                <Field label="Time" value={flyer.time} onChange={(v) => setFlyer({ ...flyer, time: v })} />
                <Field label="Location / Address" value={flyer.location} onChange={(v) => setFlyer({ ...flyer, location: v })} />
                <Field label="Contact (phone or email)" value={flyer.contact} onChange={(v) => setFlyer({ ...flyer, contact: v })} />
              </>
            ) : (
              <>
                <Field label="Your Name" value={card.name} onChange={(v) => setCard({ ...card, name: v })} />
                <Field label="Phone Number" value={card.phone} onChange={(v) => setCard({ ...card, phone: v })} />
                <Field label="Email Address" value={card.email} onChange={(v) => setCard({ ...card, email: v })} />
                <Field label="Church or Community" value={card.community} onChange={(v) => setCard({ ...card, community: v })} />
              </>
            )}
          </div>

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

        {/* Preview */}
        <div>
          <h3 className="text-lg font-bold mb-6" style={{ color: "var(--navy)" }}>
            Preview
          </h3>
          {tab === "flyer" ? <FlyerPreview f={flyer} qr={qrDataUrl} /> : <CardPreview c={card} qr={qrDataUrl} />}
        </div>
      </div>
    </div>
  );
}
