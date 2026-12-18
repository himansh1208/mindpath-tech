import Nav from '../components/Nav.tsx'
import { Link } from '../App.tsx'

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900">Mindpath Tech</h1>
        <p className="mt-2 text-slate-600">AI-powered developer workflows</p>
        <Link to="/" className="mt-6 inline-block text-blue-600 hover:underline">
          Back to home
        </Link>
      </main>
    </div>
  )
}