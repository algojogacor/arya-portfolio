import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * jasa.aryariap.my.id adalah tempat sendiri halaman jasa website.
 * Root subdomain di-rewrite ke route internal /jasa-website-surabaya,
 * canonical halaman menunjuk ke subdomain. Route di host portfolio
 * tetap bisa dibuka, tetapi canonical-nya ke subdomain agar tidak
 * terjadi konten duplikat di mata mesin pencari.
 */
export async function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (host === "jasa.aryariap.my.id" && request.nextUrl.pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/jasa-website-surabaya";
    return NextResponse.rewrite(url);
  }
  return updateSession(request);
}

export const config = {
  matcher: ["/", "/config/:path*", "/api/config/:path*"],
};
