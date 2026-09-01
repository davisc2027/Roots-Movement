import { notFound } from "next/navigation";
import { supabase, PrayerRequest } from "@/lib/supabase";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function PrayerAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const adminSecret = process.env.PRAYER_ADMIN_SECRET;

  if (!adminSecret || slug !== adminSecret) {
    notFound();
  }

  let requests: PrayerRequest[] = [];
  let dbConnected = false;

  if (supabase) {
    const { data } = await supabase
      .from("prayer_requests")
      .select("*")
      .order("created_at", { ascending: false });
    requests = data ?? [];
    dbConnected = true;
  }

  // Group by name
  const byName = requests.reduce<Record<string, PrayerRequest[]>>((acc, r) => {
    const key = r.name.toLowerCase().trim();
    acc[key] = acc[key] ?? [];
    acc[key].push(r);
    return acc;
  }, {});

  const grouped = Object.entries(byName).map(([, reqs]) => ({
    name: reqs[0].name,
    requests: reqs,
    latest: reqs[0].created_at,
  }));

  return (
    <>
      <Nav />
      <main className="min-h-screen pt-32 pb-20 px-8 md:px-16" style={{ background: "#f4f8fb" }}>
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-12">
          <p
            className="text-[10px] tracking-[4px] uppercase font-semibold mb-2"
            style={{ color: "rgba(26,45,74,0.4)" }}
          >
            Admin View
          </p>
          <h1 className="text-3xl font-bold" style={{ color: "#1a2d4a" }}>
            Prayer Requests
          </h1>
          <p className="text-sm mt-2" style={{ color: "rgba(26,45,74,0.5)" }}>
            {dbConnected
              ? `${requests.length} request${requests.length !== 1 ? "s" : ""} from ${grouped.length} ${grouped.length !== 1 ? "people" : "person"}`
              : "Database not connected yet — add Supabase env vars to Vercel to activate."}
          </p>
        </div>

        {!dbConnected && (
          <div
            className="max-w-3xl mx-auto rounded-2xl p-8 text-center"
            style={{ background: "#fff", border: "1.5px dashed rgba(26,45,74,0.2)" }}
          >
            <p className="text-sm font-medium mb-1" style={{ color: "#1a2d4a" }}>
              Waiting for database setup
            </p>
            <p className="text-xs" style={{ color: "rgba(26,45,74,0.5)" }}>
              See <code className="text-xs bg-blue-50 px-1 rounded">lib/supabase.ts</code> for setup instructions.
            </p>
          </div>
        )}

        {dbConnected && grouped.length === 0 && (
          <div
            className="max-w-3xl mx-auto rounded-2xl p-10 text-center"
            style={{ background: "#fff", border: "1.5px solid rgba(26,45,74,0.1)" }}
          >
            <p className="text-sm" style={{ color: "rgba(26,45,74,0.5)" }}>
              No prayer requests yet. Share the site and check back soon.
            </p>
          </div>
        )}

        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {grouped.map(({ name, requests: reqs }) => (
            <div
              key={name}
              className="rounded-2xl overflow-hidden"
              style={{ background: "#fff", boxShadow: "0 2px 20px rgba(26,45,74,0.07)" }}
            >
              {/* Person header */}
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{ background: "#1a2d4a" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}
                  >
                    {name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-bold text-white">{name}</span>
                </div>
                <span
                  className="text-[11px] tracking-[1px] rounded-full px-3 py-1 font-semibold"
                  style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}
                >
                  {reqs.length} request{reqs.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Requests */}
              <div className="divide-y" style={{ borderColor: "rgba(26,45,74,0.06)" }}>
                {reqs.map((r) => (
                  <div key={r.id} className="px-6 py-5">
                    <p className="text-sm leading-relaxed mb-2" style={{ color: "#1a2d4a" }}>
                      {r.request}
                    </p>
                    <p className="text-[11px]" style={{ color: "rgba(26,45,74,0.35)" }}>
                      {new Date(r.created_at).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
