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

  return (
    <header className="relative z-20 flex h-[82px] items-center justify-between gap-[30px] border-b border-border bg-background px-[5%] max-[800px]:h-[70px]">
      <Link
        href="/"
        className="whitespace-nowrap text-[19px] font-black tracking-[-1.3px]"
        aria-label="JannyTheDesigner home"
      >
        janny<span className="font-medium">the</span>designer
        <span className="text-primary">.</span>
      </Link>

      <nav
        className="flex items-center gap-[38px] text-[15px] font-medium max-[800px]:hidden"
        aria-label="Main navigation"
      >
        <Link className="transition-colors duration-200 hover:text-primary" href="/">
          Home
        </Link>
        <Link className="transition-colors duration-200 hover:text-primary" href="/#work">
          Work
        </Link>
        <Link className="transition-colors duration-200 hover:text-primary" href="/#about">
          About
        </Link>
        <div className="relative">
          <button
            className="flex items-center gap-[5px] border-0 bg-transparent text-inherit transition-colors duration-200 hover:text-primary"
            aria-expanded={switcher}
            onClick={() => setSwitcher(!switcher)}
          >
            Disciplines <ArrowDownRight size={14} />
          </button>
          {switcher && (
            <div className="absolute -left-[20px] top-[32px] flex min-w-[190px] flex-col bg-foreground p-2 text-background">
              {disciplines.map((d) => (
                <Link
                  key={d}
                  href={`/${d.toLowerCase()}`}
                  aria-current={path === `/${d.toLowerCase()}` ? 'page' : undefined}
                  onClick={() => setSwitcher(false)}
                  className="flex justify-between gap-5 p-3 transition-colors duration-200 hover:text-primary"
                >
                  The {d}
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      <Link
        className="flex items-center gap-[26px] border border-foreground px-[17px] py-[13px] text-[15px] font-medium transition-colors duration-200 hover:bg-foreground hover:text-background max-[800px]:hidden"
        href="/#contact"
      >
        Let&apos;s talk <ArrowUpRight size={16} />
      </Link>

      <button
        className="hidden border-0 bg-transparent p-2 text-foreground max-[800px]:flex"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <nav
          className="absolute left-0 right-0 top-[70px] hidden flex-col bg-foreground px-[5%] pb-[25px] pt-[18px] text-background max-[800px]:flex"
          aria-label="Mobile navigation"
          onClick={() => setOpen(false)}
        >
          <Link className="border-b border-[#526468] py-3 text-[15px]" href="/">
            Home
          </Link>
          <Link className="border-b border-[#526468] py-3 text-[15px]" href="/#work">
            Work
          </Link>
          <Link className="border-b border-[#526468] py-3 text-[15px]" href="/#about">
            About
          </Link>
          {disciplines.map((d) => (
            <Link
              key={d}
              className="border-b border-[#526468] py-3 text-[15px]"
              href={`/${d.toLowerCase()}`}
            >
              The {d}
            </Link>
          ))}
          <Link className="border-b border-[#526468] py-3 text-[15px]" href="/#contact">
            Contact
          </Link>
        </nav>
      )}
    </header>
  )
}
