import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";

export default async function proxy(request: NextRequest) {
        const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session && request.nextUrl.pathname.startsWith("/dashboard"))
        return NextResponse.redirect(new URL("/auth/login", request.url));
    if(request.nextUrl.pathname.includes("/level1"))
        return NextResponse.redirect(new URL("/admin/profile", request.url));

    return NextResponse.next();
    
}
//if cookies no user id and private route (dashboard) then redirect to login page
//if cookies user id and public route (login, signup) then redirect to dashboard

//proxy should not run on
export const config = {
    matcher: [
    // Exclude API routes, static files, image optimizations, and .png files
    '/((?!api|_next/static|_next/image|.*\\.png$).*)',
    ]
}