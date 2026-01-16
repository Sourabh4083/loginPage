"use client";
import React from 'react'
import { useSession } from 'next-auth/react'
import Navbar from './components/Navbar'
import LogoutButton from './components/LogoutButton';


const Home = () => {
  const { data: session } = useSession()

  return (
    <>
      <Navbar />
      <main role='main' className='text-center min-h-screen mt-10'>
        <h1>Welcome</h1>
        {session ? (
          <p>Logged in as {session.user.name}</p>
        ) : (
          <>
            <p>You are not logged in !</p>
            <LogoutButton />
          </>
        )}
      </main>
    </>
  )
}

export default Home
