"use server"
import { cookies } from "next/headers";

export const getPremiumNews = async({query}: {query?: {[key: string]: string | string[]| undefined}})=>{

    //! bad approach
    // const searchTerm = `${search?.searchTerm ? `?searchTerm=${search.searchTerm}`: ""}`

    const params = new URLSearchParams();

    if(query && query.searchTerm){
        params.set("searchTerm", query.searchTerm as string)
    }

    console.log(params.toString())

    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;

    if(!accessToken){
        return {
            success: false,
            message: "User Not Logged In."
        }
    }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/premium?${params.toString()}`,{
        headers:{
            cookie: `accessToken=${accessToken}`
        },
        cache: "force-cache",
        next:{
            revalidate: 60 * 60 * 6,
            tags: ["premium-posts"]
        }
    });

    const result = await res.json();

    return result;
}