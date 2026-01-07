"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 h-16 w-full border-b border-transparent bg-stone-50 transition-shadow">
      <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-8 transition-all duration-300">
        {/* Logo */}
        <Link href="/" aria-label="Home" className="cursor-pointer">
          <Image
            src="https://cdn.reducto.ai/landing-page/logos/reducto-logo.svg"
            alt="logo"
            width={100}
            height={18}
            priority
          />
        </Link>

        {/* Center nav (desktop only) */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-16 lg:flex">
          <NavLink href="/pricing">Pricing</NavLink>
          <NavLink href="/blog">Blog</NavLink>
          <NavLink href="/careers">Careers</NavLink>
          <NavLink href="https://docs.reducto.ai" external>
            Docs
          </NavLink>
        </div>

        {/* Right actions */}
        <div className="inline-flex items-center gap-4">
          <Link
            href="https://studio.reducto.ai/auth"
            target="_blank"
            className="hidden font-inter text-[14px] font-medium leading-[20px] text-stone-500 hover:text-stone-800 lg:block"
          >
            Log in
          </Link>

          <Link
            href="/contact?utm_source=website&utm_medium=contact_sales_nav"
            className="inline-flex h-[38px] items-center justify-center gap-2.5 rounded-md border border-stone-500 bg-background px-[14px] font-inter text-[14px] font-medium leading-[20px] text-stone-700 shadow-xs transition-colors duration-300 hover:bg-white hover:text-stone-800"
            style={{ fontFeatureSettings: `"salt" on, "ss02" on` }}
          >
            Contact sales
          </Link>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle mobile menu"
            onClick={() => setOpen(!open)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-gray-500 bg-white p-2.5 font-inter text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-800 lg:hidden"
            style={{ fontFeatureSettings: `"salt" on, "ss02" on` }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="15"
              fill="none"
              viewBox="0 0 14 15"
            >
              <path
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                d="M1.602 4.73h10.791M1.602 10.27h10.791"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

function NavLink({
  href,
  children,
  external,
}: {
  href: string
  children: React.ReactNode
  external?: boolean
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center py-[5px] font-inter text-[15px] font-medium leading-[22px] text-stone-600 hover:text-stone-800 lg:text-[14px] lg:leading-[20px] lg:text-stone-500"
    >
      {children}
    </Link>
  )
}
