import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TemplateEditor from "@/components/TemplateEditor";

export const metadata: Metadata = {
  title: "Resources — Roots Movement",
  description:
    "Download free flyer and business card templates to promote your own Bible study — branded for the Roots community.",
};

export default function ResourcesPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Page header */}
        <section
          className="pt-40 pb-16 px-12 text-center"
          style={{ background: "radial-gradient(ellipse at 50% 0%, #d4e9f2 0%, #eaf4f8 60%, #fff 100%)" }}
        >
          <p
            className="text-[11px] tracking-[4px] uppercase font-semibold mb-3"
            style={{ color: "var(--blue-mid)" }}
          >
            Community Tools
          </p>
          <h1
            className="font-bold leading-[1.15] mb-4"
            style={{ fontSize: "clamp(32px, 5vw, 56px)", color: "var(--navy)" }}
          >
            Bible Study Templates
          </h1>
          <p
            className="text-base leading-[1.8] max-w-[540px] mx-auto"
            style={{ color: "rgba(26,45,74,0.65)" }}
          >
            Customize a flyer or business card for your own Bible study group.
            Fill in your details, preview in real time, and download a print-ready PDF — free.
          </p>
        </section>

        {/* Editor */}
        <section className="py-16 px-12">
          <TemplateEditor />
        </section>
      </main>
      <Footer />
    </>
  );
}
