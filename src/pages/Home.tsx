import Nav from '../components/Nav.tsx'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900">Mindpath Tech</h1>
        <p className="mt-2 text-slate-600">AI-powered developer workflows</p>
      </main>
    </div>
  )
}