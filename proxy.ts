import { NextRequest, NextResponse } from "next/server";

export default function proxy(request: NextRequest) {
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