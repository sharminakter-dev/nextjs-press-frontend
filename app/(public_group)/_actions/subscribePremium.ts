"use server"

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const subscribePremium = async() =>{
     const cookieStore = await cookies();
    
        const accessToken = cookieStore.get("accessToken")?.value;
    
        if(!accessToken){
            return {
                success: false,
                message: "User Not Logged In."
            }
        }
    
        const res = await fetch(`${process.env.BACKEND_API_URL}/api/subscription/checkout`,{
            method : "POST",
            headers:{
                cookie: `accessToken=${accessToken}`
            },
            
        });
    
        const result = await res.json();

        if(result.success && result.data.paymentUrl){
            redirect(result.data.paymentUrl)
        }
    
        return result;
}