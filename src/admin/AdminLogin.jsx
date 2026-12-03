import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../data/PortfolioContext.jsx'

function Icon({ children, className = 'text-body-lg' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
}

export default function AdminLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [checking, setChecking] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    api.getSession().then(({ authenticated }) => {
      if (mounted && authenticated) navigate('/admin', { replace: true })
    }).catch(() => {}).finally(() => {
      if (mounted) setChecking(false)
    })
    return () => { mounted = false }
  })

  if (checking) {
    return <main className="grid min-h-screen place-items-center bg-surface font-body text-body-md text-on-surface-variant">Checking your session…</main>
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api.login(username, password)
      navigate('/admin', { replace: true })
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-surface px-page-margin py-section-sm font-body text-on-surface selection:bg-accent selection:text-on-accent">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      <section className="relative w-full max-w-md rounded-xl border border-outline bg-surface-container-low p-gutter-lg shadow-2xl sm:p-gutter-2xl">
        <Link to="/" className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant transition-colors hover:text-accent">
          <Icon className="text-body-md">arrow_back</Icon>Back to portfolio
        </Link>
        <div className="mb-gutter-xl mt-gutter-2xl flex flex-col gap-gutter-sm">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-outline bg-surface-container font-headline text-label-sm text-accent">TH</span>
          <p className="mt-gutter-md font-headline text-label-sm uppercase tracking-widest text-accent">Portfolio Control</p>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">Welcome back.</h1>
          <p className="font-body text-body-md text-on-surface-variant">Sign in to manage your portfolio content and projects.</p>
        </div>

        <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-gutter-xs font-label text-label-md text-on-surface" htmlFor="admin-username">
            Username
            <input id="admin-username" autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} className="w-full rounded-sm border border-outline bg-surface px-gutter-md py-gutter-md font-body text-body-md text-on-surface outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" />
          </label>
          <label className="flex flex-col gap-gutter-xs font-label text-label-md text-on-surface" htmlFor="admin-password">
            Password
            <span className="relative">
              <input id="admin-password" type={passwordVisible ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-sm border border-outline bg-surface px-gutter-md py-gutter-md pr-12 font-body text-body-md text-on-surface outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" />
              <button type="button" aria-label={passwordVisible ? 'Hide password' : 'Show password'} onClick={() => setPasswordVisible((visible) => !visible)} className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-on-surface-variant hover:text-accent"><Icon className="text-body-md">{passwordVisible ? 'visibility_off' : 'visibility'}</Icon></button>
            </span>
          </label>
          {error && <p role="alert" className="rounded-sm border border-error/40 bg-error/10 px-gutter-md py-gutter-sm font-label text-label-md text-error">{error}</p>}
          <button type="submit" disabled={busy} className="mt-gutter-sm inline-flex w-full items-center justify-center gap-gutter-sm rounded-sm bg-accent px-gutter-lg py-gutter-md font-label text-label-lg text-on-accent transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60">
            {busy ? 'Signing in…' : 'Sign in'}<Icon className="text-body-md">arrow_forward</Icon>
          </button>
        </form>
        <p className="mt-gutter-lg border-t border-outline pt-gutter-md font-label text-label-sm text-on-surface-variant">First login: <span className="text-on-surface">mohammad</span> / <span className="text-on-surface">mohammad</span>. Change the password in Account Settings.</p>
      </section>
    </main>
  )
}
