import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("profiles")
      .select("id", { head: true, count: "exact" });

    if (error) {
      return NextResponse.json(
        { ok: false, message: "Supabase was reached, but the profiles table could not be queried." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Supabase database connection is working." },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Supabase is not configured. Check the .env.local values." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
