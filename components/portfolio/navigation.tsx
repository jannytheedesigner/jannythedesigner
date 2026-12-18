'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'

const disciplines = ['Designer', 'Developer', 'Strategist', 'Creative']
export function Navigation() {
  const [open, setOpen] = useState(false)
  const [switcher, setSwitcher] = useState(false)
  const path = usePathname()
  return <header className="site-header">
    <Link href="/" className="wordmark" aria-label="JannyTheDesigner home">janny<span>the</span>designer<span className="wordmark-dot">.</span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      <Link href="/">Home</Link><Link href="/#work">Work</Link><Link href="/#about">About</Link>
      <div className="switcher-wrap"><button className="nav-switcher" aria-expanded={switcher} onClick={() => setSwitcher(!switcher)}>Disciplines <ArrowDownRight size={14}/></button>
        {switcher && <div className="switcher-menu">{disciplines.map((d) => <Link onClick={() => setSwitcher(false)} aria-current={path === `/${d.toLowerCase()}` ? 'page' : undefined} key={d} href={`/${d.toLowerCase()}`}>The {d}<ArrowUpRight size={15}/></Link>)}</div>}
      </div>
    </nav>
    <Link className="header-contact" href="/#contact">Let&apos;s talk <ArrowUpRight size={16}/></Link>
    <button className="mobile-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation" onClick={() => setOpen(false)}><Link href="/">Home</Link><Link href="/#work">Work</Link><Link href="/#about">About</Link>{disciplines.map(d => <Link key={d} href={`/${d.toLowerCase()}`}>The {d}</Link>)}<Link href="/#contact">Contact</Link></nav>}
  </header>
}
