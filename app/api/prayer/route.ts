import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = body.name?.trim();
  const request = body.request?.trim();

  if (!name || !request) {
    return NextResponse.json({ error: "Name and request are required." }, { status: 400 });
  }

  if (!supabase) {
    return NextResponse.json(
      { error: "Database not connected yet — check back soon." },
      { status: 503 }
    );
  }

  const { error } = await supabase
    .from("prayer_requests")
    .insert({ name, request });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  const adminSecret = process.env.PRAYER_ADMIN_SECRET;

  if (!adminSecret || secret !== adminSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ requests: [], dbConnected: false });
  }

  const { data, error } = await supabase
    .from("prayer_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ requests: data, dbConnected: true });
}
