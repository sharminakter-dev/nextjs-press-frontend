import { cookies } from 'next/headers';
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'
import jwt, { JwtPayload } from "jsonwebtoken";
import { jwtUtils } from './utils/jwt';
import { getNewAccessToken } from './service/refreshToken';
import { getSubscriptionStatus } from './app/(public_group)/_actions/getSubscriptionStatus';

const AUTH_ROUTES = ["/login", "/register"];
// const PUBLIC_ROUTES = ["/", "/news", "/login", "/register"];
const PUBLIC_ROUTES = ["/", "/news"];

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
    const pathName = request.nextUrl.pathname;

    const cookieStore = await cookies();
    // const accessToken = cookieStore.get("accessToken");

    let accessToken = request.cookies.get("accessToken")?.value;
    const refreshToken = request.cookies.get("refreshToken")?.value;

    let decodedAccessToken = accessToken ? jwtUtils.verifyToken(accessToken, process.env.JWT_ACCESS_SECRET! as string) as JwtPayload : null;
    const decodedRefreshToken = refreshToken ? jwtUtils.verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET! as string) as JwtPayload : null;

    if(!decodedAccessToken?.success && decodedRefreshToken){
    
        // access Token is expired but refresh token is valid
        const result = await getNewAccessToken();
  
        if(result.success){
            const newAccessToken = result.data.accessToken;

            cookieStore.set("accessToken", newAccessToken, {
                httpOnly: true,
                maxAge: 60 * 60 * 24,
                sameSite: "lax"
            });

            accessToken = newAccessToken;
            decodedAccessToken = jwtUtils.verifyToken(accessToken!, process.env.JWT_ACCESS_SECRET as string)
        }
    }

    let userRole = null;

    if(!decodedAccessToken?.success){
        // token has expired or invalid, clear the cookies
        cookieStore.delete("accessToken");
    }

    if(decodedAccessToken?.success && decodedAccessToken.data){
        userRole = (decodedAccessToken.data as JwtPayload).role;
    }

    // user is already logged in and trying to access login/ register page, redirect to dashboard or root
    if(accessToken && AUTH_ROUTES.includes(pathName)){
        if(userRole === 'USER'){
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }else if(userRole === 'ADMIN'){
            return NextResponse.redirect(new URL('/admin-dashboard', request.url)); 
        }else if(userRole === 'AUTHOR'){
            return NextResponse.redirect(new URL('/author-dashboard', request.url)); 
        }else{
            return NextResponse.redirect(new URL('/', request.url)); 
        }
    }

    // * Authentication

    // const isPublic = PUBLIC_ROUTES.includes(pathName) || pathName.startsWith("/news/");
    const isPublicRoute = PUBLIC_ROUTES.some((route)=> pathName === route || pathName.startsWith(route + "/"));
    const isAuthRoute = AUTH_ROUTES.some((route)=> pathName === route || pathName.startsWith(route + "/"));

    // Authenticated pages protection: Authorization is not handled yet
    if(!accessToken && !isPublicRoute && !isAuthRoute){
        const loginUrl = new URL("/login", request.url);

        loginUrl.searchParams.set("redirectTo", pathName);

        return NextResponse.redirect(loginUrl);
    }

    //* Authorization: Role based Authorization
    if(pathName.startsWith("/dashboard") && userRole !== "USER"){
        return NextResponse.redirect(new URL("/not-found", request.url));
    }else if(pathName.startsWith("/admin-dashboard") && userRole !== "ADMIN"){
        return NextResponse.redirect(new URL("/not-found", request.url));
    }else if(pathName.startsWith("/author-dashboard") && userRole !== "AUTHOR"){
        return NextResponse.redirect(new URL("/not-found", request.url));
    }

    const subscriptionStatus = await getSubscriptionStatus();

    const isActive = Boolean(
        subscriptionStatus?.success && subscriptionStatus.data?.isSubscribed,
    );

    if(pathName === "/premium"){
        const subscriptionStatus = await getSubscriptionStatus();

        const isActive = Boolean(
            subscriptionStatus?.success && subscriptionStatus.data?.isSubscribed,
        );

        if(!isActive){
            return NextResponse.redirect(new URL("/payment", request.url));
        }

    }

    // if(pathName === "/payment"){
    //     if(isActive){
    //         return NextResponse.redirect(new URL("/premium", request.url))
    //     }
    // }


//   return NextResponse.redirect(new URL('/', request.url))
    return NextResponse.next();
}
 
// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }
 
export const config = {
  matcher:[ 
        // '/dashboard/:path*',
        // '/admin-dashboard/:path*'
        '/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)'
    ],
}