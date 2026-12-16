'use client'
import { FormEvent } from 'react'
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {BobbingDots} from '@/components/ui/LoadingUi';

export default function LoginForm() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [isButtonDisabled, setButtonDisabled] = useState(false)
const router = useRouter()
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {

    event.preventDefault()
    
    try{
    setButtonDisabled(true)
    const response = await fetch('/api/auth/login', {
      
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (response.ok) {
      router.push('/dashboard')
    } else {
      alert('Invalid email or password')
    }
    }
catch(error){
  console.error(error)
}
finally{
  setButtonDisabled(false)
}
}

  

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#090711] px-4 text-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">

          <h1 className="text-2xl font-bold tracking-tight">
            Welcome 
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Sign in to access your dashboard
          </p>
        </div>

        <div className="bg-[#11101c] border border-white/[0.08] rounded-2xl p-8 shadow-2xl shadow-black/40">

          <form className="space-y-5" onSubmit={handleSubmit}>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email address
              </label>

              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full bg-[#090711] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-300"
                >
                  Password
                </label>

                <a
                  href="#"
                  className="text-xs text-violet-400 hover:text-violet-300 transition"
                >
                  Forgot password?
                </a>
              </div>

              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full bg-[#090711] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <button
              type="submit" 
              disabled={isButtonDisabled}
              className={`w-full ${
 isButtonDisabled
    ? 'bg-violet-500 cursor-not-allowed '
    : 'bg-violet-600 hover:bg-violet-500 active:scale-[0.98]'
} transition-all rounded-xl py-3 font-semibold text-sm shadow-lg shadow-violet-600/20`}
            >
               {isButtonDisabled ? <BobbingDots/> :'Log In'}
            </button>

          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-xs text-gray-600">SECURE ACCESS</span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <p className="text-center text-xs text-gray-600">
            Authorized personnel only.
          </p>
        </div>

        <p className="text-center text-xs text-gray-600 mt-8">
          © 2026 Dima.dev. All rights reserved.
        </p>

      </div>
    </main>
  );

}
