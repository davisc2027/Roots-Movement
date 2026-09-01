"use client";

import { useState } from "react";

export default function PrayerModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [request, setRequest] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !request.trim()) return;
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/prayer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), request: request.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
      } else {
        setErrorMsg(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error — please try again.");
      setStatus("error");
    }
  }

  function close() {
    setOpen(false);
    setTimeout(() => {
      setStatus("idle");
      setName("");
      setRequest("");
      setErrorMsg("");
    }, 300);
  }

  const inputStyle = {
    background: "#f0f6f9",
    border: "1.5px solid rgba(26,45,74,0.12)",
    color: "#1a2d4a",
    borderRadius: 12,
    width: "100%",
    padding: "12px 16px",
    fontSize: 14,
    outline: "none",
    fontFamily: "inherit",
  } as React.CSSProperties;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-1.5 rounded-full text-[12px] font-semibold tracking-[1.5px] uppercase transition-all duration-200"
        style={{
          border: "1.5px solid rgba(255,255,255,0.35)",
          color: "rgba(255,255,255,0.75)",
        }}
        onMouseOver={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.7)";
          (e.currentTarget as HTMLButtonElement).style.color = "#fff";
        }}
        onMouseOut={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.35)";
          (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.75)";
        }}
      >
        Pray
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6"
          style={{ background: "rgba(10,18,35,0.72)", backdropFilter: "blur(6px)" }}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div
            className="relative w-full max-w-md rounded-2xl"
            style={{ background: "#fff", boxShadow: "0 32px 80px rgba(10,18,35,0.35)" }}
          >
            <button
              onClick={close}
              className="absolute top-4 right-5 text-2xl leading-none transition-opacity"
              style={{ color: "#1a2d4a", opacity: 0.3 }}
              onMouseOver={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.65")}
              onMouseOut={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.3")}
            >
              ×
            </button>

            {status === "success" ? (
              <div className="flex flex-col items-center text-center p-10">
                <div className="text-5xl mb-5">🙏</div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "#1a2d4a" }}>
                  We're praying with you
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(26,45,74,0.6)" }}
                >
                  Your request has been received. The Roots community will lift you up.
                </p>
                <p
                  className="text-xs mt-3 italic"
                  style={{ color: "rgba(26,45,74,0.38)" }}
                >
                  "Bear one another's burdens…" — Galatians 6:2
                </p>
                <button
                  onClick={close}
                  className="mt-7 px-8 py-3 rounded-full text-[13px] font-bold tracking-[1.5px] uppercase text-white"
                  style={{ background: "#1a2d4a" }}
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5 p-8">
                <div>
                  <p
                    className="text-[10px] tracking-[3px] uppercase font-semibold mb-1"
                    style={{ color: "rgba(26,45,74,0.4)" }}
                  >
                    Prayer Request
                  </p>
                  <h3 className="text-[22px] font-bold" style={{ color: "#1a2d4a" }}>
                    Share your heart
                  </h3>
                  <p
                    className="text-[13px] mt-1 leading-relaxed"
                    style={{ color: "rgba(26,45,74,0.55)" }}
                  >
                    Whatever you're carrying — we're here.
                  </p>
                </div>

                <div>
                  <label
                    className="block text-[11px] tracking-[2px] uppercase font-semibold mb-1.5"
                    style={{ color: "rgba(26,45,74,0.5)" }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First name is fine"
                    style={inputStyle}
                    onFocus={(e) =>
                      ((e.target as HTMLInputElement).style.borderColor = "#7aaec8")
                    }
                    onBlur={(e) =>
                      ((e.target as HTMLInputElement).style.borderColor = "rgba(26,45,74,0.12)")
                    }
                  />
                </div>

                <div>
                  <label
                    className="block text-[11px] tracking-[2px] uppercase font-semibold mb-1.5"
                    style={{ color: "rgba(26,45,74,0.5)" }}
                  >
                    Prayer Request
                  </label>
                  <textarea
                    required
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    placeholder="Share whatever is on your heart…"
                    rows={4}
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) =>
                      ((e.target as HTMLTextAreaElement).style.borderColor = "#7aaec8")
                    }
                    onBlur={(e) =>
                      ((e.target as HTMLTextAreaElement).style.borderColor =
                        "rgba(26,45,74,0.12)")
                    }
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm" style={{ color: "#b94a4a" }}>
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="py-4 rounded-xl text-[13px] font-bold tracking-[2px] uppercase text-white transition-all disabled:opacity-60"
                  style={{ background: "#1a2d4a" }}
                >
                  {status === "submitting" ? "Submitting…" : "Submit Prayer Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
