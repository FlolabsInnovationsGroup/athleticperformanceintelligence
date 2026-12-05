import { NextResponse } from "next/server";

/** Ignore pre-hydration template placeholder asset requests like /{{ w.img }} */
export function middleware(request) {
  let path = request.nextUrl.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    // Malformed percent-encoding: check the raw path instead of throwing a 500.
  }
  if (path.includes("{{") || path.includes("}}")) {
    return new NextResponse(null, { status: 204 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt).*)"],
};
