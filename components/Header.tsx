"use client"

import { Tag } from "lucide-react"
import Link from "next/link"

export default function Header() {
  return (
    <>
      <nav className="fixed top-0 z-50 h-16 w-full border-b border-transparent bg-stone-50 transition-shadow">
        <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-8 transition-all duration-300">
          
          {/* Logo + Brand Name */}
          <Link
            href="/"
            aria-label="Home"
            className="cursor-pointer flex items-center gap-3"
          >
            {/* Logo */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9D17A0]">
              <span className="text-sm font-semibold text-white"><Tag></Tag></span>
            </div>

            {/* Brand Text */}
            <span className="font-serif text-[20px] font-semibold tracking-tight text-stone-800">
              Custom Label
            </span>
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-16 lg:flex">
            <a className="font-inter flex items-center py-[5px] text-[15px] leading-[22px] font-medium lg:text-[14px] lg:leading-[20px] hover:text-stone-800 text-[#9D17A0] lg:text-[#9D17A0]" href="/home">Home</a>
            <a className="font-inter flex items-center py-[5px] text-[15px] leading-[22px] font-medium text-stone-600 lg:text-[14px] lg:leading-[20px] lg:text-stone-500 hover:text-stone-800" href="/products">Products</a>
            <a className="font-inter flex items-center py-[5px] text-[15px] leading-[22px] font-medium text-stone-600 lg:text-[14px] lg:leading-[20px] lg:text-stone-500 hover:text-stone-800" href="/orders">Orders</a>
            <a className="font-inter flex items-center py-[5px] text-[15px] leading-[22px] font-medium text-stone-600 lg:text-[14px] lg:leading-[20px] lg:text-stone-500 hover:text-stone-800" href="/about">About</a>
          </div>

          <Link
            href="/contact?utm_source=website&utm_medium=contact_sales_nav"
            className="inline-flex items-center justify-center font-medium font-inter gap-2.5 transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none border bg-background shadow-xs hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 disabled:hover:bg-background disabled:hover:text-current h-[38px] text-[14px] leading-[20px] px-[14px] border-stone-500 text-stone-700 hover:bg-white"
            style={{ fontFeatureSettings: '"salt" on, "ss02" on' }}
          >
            Log in
          </Link>

        </div>
      </nav>
    </>
  )
}
