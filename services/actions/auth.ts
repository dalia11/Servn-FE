"use server";

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { isAPIError } from "better-auth/api";

export async function SignIn(formdata: FormData) {
    const email = String(formdata.get("email") ?? "").trim();
    //need to validate email
    const password = String(formdata.get("password") ?? "").trim();

    console.log(email,password)

    //action to sbmit to signIn
    try {
        await auth.api.signInEmail({
            body:{
                email,
                password
            }
        });
    } catch(error){
            if (isAPIError(error)) {
      return {
        success: false,
        message: "Incorrect email or password.",
      };
    }

    console.error(error);

    return {
      message: "Something went wrong. Please try again.",
    };
    }
    redirect("/");
    
}
export async function SignUp(formdata: FormData ) {
    const name = String(formdata.get("name") ?? "").trim();
    const email = String(formdata.get("email") ?? "").trim();
    //need to validate email
    const password = String(formdata.get("password") ?? "").trim();
    const confirmPassword = String(formdata.get("confirmPassword") ?? "").trim();
    //check if passwords match and valid
    const terms = String(formdata.get("terms") ?? "").trim();
    //check if terms are true and accepted
    console.log("name", name,email,password,confirmPassword,terms)

    //send verification mail
    //action to sbmit to signup
    await auth.api.signUpEmail({
        body:{
            email,
            name,
            password
        }
    });
    redirect("/");
    
}
export async function SignOut() {
    await auth.api.signOut({
        headers: await headers()
    })

    redirect("/auth/login");
    
}
export async function ForgetPW(formdata: FormData ) {
    const name = String(formdata.get("name") ?? "").trim();
    console.log("name", name)

    //action to sbmit to signup
    //revalidate to re-render the page and get most recent data
    //revalidatePath("/posts");
    //revalidateTag("posts");
    
}