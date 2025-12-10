import { NextResponse } from "next/server"; 
import { NextRequest } from "next/server";

const protectedRoutes = ["/dashboard"];
const publicRoutes = ["/", "/signup"];

export default async function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const isProctectedRoutes = protectedRoutes.includes(path);
    const isPublicRoutes = publicRoutes.includes(path);

    if (isProctectedRoutes) {
        return NextResponse.redirect(new URL("/", req.url));
    }
    if (isPublicRoutes && ! req.nextUrl.pathname.startsWith('/dashboard')) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    return NextResponse.next();
}
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}