import { NextResponse, type NextRequest } from "next/server";

const allowedHosts = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

export function proxy(request: NextRequest) {
  const hostHeader = request.headers.get("host") ?? "";
  const host = hostHeader.startsWith("[")
    ? hostHeader.slice(0, hostHeader.indexOf("]") + 1).toLowerCase()
    : hostHeader.split(":")[0]?.toLowerCase();

  if (host && !allowedHosts.has(host)) {
    return new NextResponse("TaskClaw MVP is localhost-only. Bind to 127.0.0.1 for testing.", { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
