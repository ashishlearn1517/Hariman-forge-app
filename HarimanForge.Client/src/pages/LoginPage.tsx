import { useState, type FormEvent } from 'react'
import axios from 'axios'
import { LockKeyhole, LogIn, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui/button'

export function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)
    try {
      await login(email, password)
    } catch (error) {
      if (axios.isAxiosError(error) && !error.response) {
        setError('Unable to reach Hariman Forge API. Please make sure the API is running.')
      } else {
        setError('Unable to sign in with those credentials.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-[#111923]">
      <div className="grid min-h-screen lg:grid-cols-[480px_minmax(0,1fr)]">
        <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white px-6 py-8 shadow-2xl shadow-slate-950/10 sm:px-10 lg:px-14">
          <img className="pointer-events-none absolute right-0 top-0 w-44 opacity-80" src="/brand/ubold-auth-card-bg.svg" alt="" aria-hidden="true" />

          <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-[370px] flex-col justify-center">
            <div className="mb-10 text-center">
              <img className="mx-auto h-auto w-full max-w-[280px] object-contain" src="/brand/hariman-forge-login-logo.png" alt="Hariman Forge logo" />
              <p className="mt-2 text-sm leading-6 text-slate-500">Let's get you signed in. Enter your email and password to continue.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#283342]">
                  Email address <span className="text-red-500">*</span>
                </span>
                <span className="relative block">
                  <input className="h-11 w-full rounded-md border border-slate-200 bg-[#f7f9fc] px-3 pr-10 text-sm text-[#111923] outline-none transition placeholder:text-slate-400 focus:border-[#2da8ff] focus:bg-white focus:ring-2 focus:ring-[#2da8ff]/15" value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" placeholder="admin@harimanforge.local" required />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#283342]">
                  Password <span className="text-red-500">*</span>
                </span>
                <span className="relative block">
                  <input className="h-11 w-full rounded-md border border-slate-200 bg-[#f7f9fc] px-3 pr-10 text-sm text-[#111923] outline-none transition placeholder:text-slate-400 focus:border-[#2da8ff] focus:bg-white focus:ring-2 focus:ring-[#2da8ff]/15" value={password} onChange={(event) => setPassword(event.target.value)} type="password" autoComplete="current-password" placeholder="Password" required />
                  <LockKeyhole className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                </span>
              </label>

              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="inline-flex items-center gap-2 text-slate-600">
                  <input className="h-4 w-4 rounded border-slate-300 accent-[#1479bd]" type="checkbox" defaultChecked />
                  Keep me signed in
                </label>
                <button type="button" className="text-slate-500 underline-offset-4 hover:text-[#1479bd] hover:underline">
                  Forgot Password?
                </button>
              </div>

              {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

              <Button className="h-11 w-full border-0 bg-[#1479bd] text-sm font-bold text-white shadow-sm shadow-[#1479bd]/20 hover:bg-[#2da8ff]" disabled={isSubmitting}>
                {isSubmitting ? <LockKeyhole size={17} /> : <LogIn size={17} />}
                {isSubmitting ? 'Signing in' : 'Sign In'}
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Hariman Forge ERP <span className="font-semibold text-slate-700">Foundation</span>
            </p>
            <p className="mt-auto pt-10 text-center text-xs text-slate-400">Designed and developed by Ashish for Hariman Technologies</p>
          </div>
        </section>

        <section className="relative hidden min-h-screen overflow-hidden bg-[#07111e] lg:block">
          <div className="absolute inset-0 bg-[url('/brand/ubold-auth.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,17,30,0.12),rgba(7,17,30,0.62)),radial-gradient(circle_at_72%_28%,rgba(45,168,255,0.22),transparent_24rem)]" />
          <div className="absolute bottom-0 left-0 right-0 p-10">
            <div className="max-w-xl rounded-lg border border-white/10 bg-[#07111e]/45 p-5 text-white shadow-2xl shadow-black/20 backdrop-blur-md">
              <div className="text-sm font-semibold uppercase text-[#8fd5ff]">Hariman Forge</div>
              <h2 className="mt-2 text-2xl font-semibold">Built for inventory, procurement, maintenance, compliance, and data-driven decision making.</h2>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
