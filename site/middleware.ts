import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_FILE = /\.[^/]+$/;

function isExcluded(pathname: string): boolean {
  return (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes("/opengraph-image") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    PUBLIC_FILE.test(pathname)
  );
}

function preferredLocale(req: NextRequest): "da" | "en" | "es" {
  const al = (req.headers.get("accept-language") ?? "").toLowerCase();
  const first = al.split(",")[0]?.trim() ?? "";
  if (first.startsWith("da")) return "da";
  if (first.startsWith("es")) return "es";
  return "en";
}

function pathLocale(pathname: string): "da" | "en" | "es" {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/es" || pathname.startsWith("/es/")) return "es";
  return "da";
}

function stripLocalePath(pathname: string): string {
  if (pathname === "/en" || pathname === "/es") return "/";
  if (pathname.startsWith("/en/") || pathname.startsWith("/es/")) return pathname.slice(3);
  return pathname;
}

function withLocalePath(locale: "da" | "en" | "es", bare: string): string {
  if (locale === "da") return bare;
  if (bare === "/") return `/${locale}`;
  return `/${locale}${bare}`;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (isExcluded(pathname)) return NextResponse.next();

  const current = pathLocale(pathname);
  const cookie = req.cookies.get("ml_lang")?.value;
  const saved = cookie === "da" || cookie === "en" || cookie === "es" ? cookie : null;

  if (saved && saved !== current) {
    const url = req.nextUrl.clone();
    url.pathname = withLocalePath(saved, stripLocalePath(pathname));
    return NextResponse.redirect(url);
  }

  // First visit, no cookie: follow the browser, but never bounce an explicit /en or /es URL.
  if (!saved && current === "da") {
    const want = preferredLocale(req);
    if (want !== "da") {
      const url = req.nextUrl.clone();
      url.pathname = withLocalePath(want, pathname);
      return NextResponse.redirect(url);
    }
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-ml-lang", current);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
