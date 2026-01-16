"use client"
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PasswordRedirect({ children }) {
    const { data: session } = useSession()
    const router = useRouter()


    useEffect(() => {
        if(!session) return
        if (session && session.user && session.user.passwordSet === false) {
            router.push("/create-password")
        }
    }, [session])

    return children
}