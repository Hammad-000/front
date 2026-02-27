"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">MyApp</h1>

        <div className="flex gap-6">
          <Link href="/dashboard" className="hover:text-blue-500">
            Dashboard
          </Link>

          <Link href="/" className="hover:text-blue-500">
            Home
          </Link>

          <Link href="/about" className="hover:text-blue-500">
            About
          </Link>

          <Link href="/logout" className="hover:text-blue-500">
            Logout
          </Link>



          {/* <Link href="/login" className="hover:text-blue-500">
            Login
          </Link> */}

        </div>
      </div>
    </nav>
  )
}