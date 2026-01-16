"use client";

import { useRouter } from "next/navigation";
import LogoutButton from "./LogoutButton";
import { useSession } from "next-auth/react";


export default function Navbar() {
  const { data: session, status } = useSession();

  const router = useRouter()

  return (
    <nav role="navigation" className="bg-gray-800 flex justify-around items-center p-4 text-black rounded-b-full text-center">

      {status === "loading" && (
        <div>Loading...</div>
      )}

      {session ? (
        <>

          <img
            onClick={() => router.push('/')}
            className="w-10 h-10 rounded-full border "
            src={session.user?.image}
            alt="User Image"
          />


          <div className="font-bold text-blue-300 text-xs">{session.user?.name}</div>

          <div className="flex gap-1 ">
            <button className='bg-black cursor-pointer  hover:bg-gray-800 text-white p-2 rounded text-xs font-bold'
              onClick={() => router.push('/profile')}>
              My Profile
            </button>
            <LogoutButton />
          </div>
        </>
      ) : (
        <>
          <div className="text-white text-xs">Please login !</div>
          <LogoutButton />
        </>
      )}
    </nav>
  );
}
