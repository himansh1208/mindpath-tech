import { useEffect, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import Home from './pages/Home.tsx'
import About from './pages/About.tsx'

/**
 * Minimal client-side router built on the History API, so the app can serve
 * real paths (`/`, `/about`) without pulling in a routing dependency.
 */
export function usePath(): string {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return path
}

type LinkProps = {
  to: string
  children: ReactNode
  className?: string
}

export function Link({ to, children, className }: LinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) {
      return
    }
    event.preventDefault()
    if (window.location.pathname === to) {
      return
    }
    window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <a href={to} onClick={onClick} className={className}>
      {children}
    </a>
  )
}

export default function App() {
  const path = usePath()

  switch (path) {
    case '/about':
      return <About />
    default:
      return <Home />
  }
}