import { Outlet } from '@tanstack/react-router'
import { useProfile } from '../hooks/useProfile'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Root() {
  const { data: profile, isLoading, error } = useProfile()

  if (isLoading) return <div className="container mt-16 text-zinc-400">Loading…</div>
  if (error || !profile) return <div className="container mt-16 text-red-500">Failed to load data.</div>

  return (
    <div className="bg-white flex flex-col gap-16 min-h-screen">
      <Header profile={profile} />
      <main className="flex flex-col gap-16">
        <Outlet />
      </main>
      <Footer profile={profile} />
    </div>
  )
}
