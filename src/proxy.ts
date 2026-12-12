import { NextResponse, type NextRequest } from "next/server";

/**
 * Real (server-side) password protection using HTTP Basic Auth.
 *  - REVIEW_PASSWORD protects /review (family review tools). If unset, /review is closed.
 *  - SITE_PASSWORD (optional) protects the whole website, e.g. while only family should see it.
 *    Note: WhatsApp cannot show a link preview for a password-protected site.
 * Username can be anything (e.g. "family"); only the password is checked.
 */
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function passwordFrom(req: NextRequest) {
  const h = req.headers.get("authorization");
  if (!h?.startsWith("Basic ")) return null;
  try {
    const decoded = atob(h.slice(6));
    return decoded.slice(decoded.indexOf(":") + 1);
  } catch {
    return null;
  }
}

function challenge(realm: string) {
  return new NextResponse("Password required.", {
    status: 401,
    headers: { "WWW-Authenticate": `Basic realm="${realm}", charset="UTF-8"`, "Cache-Control": "no-store" },
  });
}

export function proxy(req: NextRequest) {
  const isReview = req.nextUrl.pathname.startsWith("/review");
  const sitePw = process.env.SITE_PASSWORD;
  const reviewPw = process.env.REVIEW_PASSWORD;
  const given = passwordFrom(req);

  if (isReview) {
    if (!reviewPw) return new NextResponse("Family review is not enabled.", { status: 404 });
    if (!given || !safeEqual(given, reviewPw)) {
      return challenge("Family review");
    }
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "no-store");
    return res;
  }

  if (sitePw && (!given || !safeEqual(given, sitePw))) return challenge("Pramit & Rupali");
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|og.jpg|icon.png|apple-icon.png).*)"],
};
