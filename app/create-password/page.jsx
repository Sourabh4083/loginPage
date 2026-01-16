"use client"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useSession } from "next-auth/react"    

export default function CreatePasswordPage() {
    const [password, setPassword] = useState("")
    const router = useRouter()
      const { data: session } = useSession()
    

    async function handleSubmit(e) {
        e.preventDefault()

        await fetch("/api/set-password", {
            method: "POST",
            body: JSON.stringify({ password }),
        });

        await signIn("credentials", {
            redirect: false,
            email: session.user.email,
            password: password,
        });

        router.push("/");
    }
    return (
        <div className="flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold mt-2">Create a Password</h1>
            <form onSubmit={handleSubmit}>
                <div className="mt-10">

                    <input className="border border-r-0 px-2 rounded-r-none rounded py-1" type="password"
                        placeholder="New password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="bg-blue-600 hover:bg-blue-700 px-2 rounded-l-none cursor-pointer py-1 rounded " type="submit">Save Password</button>
                </div>
            </form>
        </div>
    )
}