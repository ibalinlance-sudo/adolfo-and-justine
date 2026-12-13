import { NextResponse, type NextRequest } from "next/server";

// The original photos were renamed "couples (n)" → "coupless (n)". Saved content (or a cached page) that still
// names an old file gets the renamed one instead of a broken image.
export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const fixed = url.pathname.replace(/^\/images\/(portrait|landscape)\/couples(%20| )\(/, "/images/$1/coupless$2(");
  if (fixed === url.pathname) return NextResponse.next();
  url.pathname = fixed;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/images/portrait/:path*", "/images/landscape/:path*"] };
