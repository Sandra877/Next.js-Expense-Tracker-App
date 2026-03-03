"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleSubmit(e: any) {
    e.preventDefault()

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false
    })

    if (!res?.error) router.push("/LandingPage")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-purple-600 mb-4">
          Login
        </h2>

        <input
          placeholder="Email"
          className="input"
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="input mt-2"
          onChange={e => setPassword(e.target.value)}
        />

        <button className="mt-4 bg-purple-600 text-white w-full py-2 rounded-lg">
          Sign In
        </button>

       <p className="text-sm text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <Link
            href="/signup"
            className="text-purple-600 font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  )
}