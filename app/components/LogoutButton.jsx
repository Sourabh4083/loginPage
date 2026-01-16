"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function LogoutButton() {
  const {data: session}  = useSession()
  return (
    <div>

    {session ? (
      <>
      <button
        onClick={() => signOut()}
        className="bg-red-500 hover:bg-gray-800 hover:text-red-500 cursor-pointer p-2 text-xs rounded text-white font-semibold"
        >
        Logout
      </button>
      </>
      
    ):(
      <Link href="/login">
        <button
        className="bg-green-600 text-black px-2 py-1 rounded text-xs font-bold hover:bg-green-500 cursor-pointer"
        >Log-In</button>
      </Link>
    )}
    </div>
  );
}
