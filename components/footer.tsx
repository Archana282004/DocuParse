"use client";

import { Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div className="bg-[#690F6B] px-6 md:px-16 xl:px-0 relative">
      <footer className="mx-auto flex max-w-[1280px] flex-col pt-12 pb-6 md:pt-20 xl:px-8 xl:pt-40">
        <h2 className="sr-only">Footer</h2>

        <div className="flex flex-col justify-between gap-10 md:gap-16 xl:flex-row">
          {/* Logo + description */}
          <div className="flex flex-col gap-8">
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
            <span className="font-serif text-[20px] font-semibold tracking-tight text-white">
              Custom Label
            </span>
          </Link>

            <div className="flex flex-col gap-8 md:gap-10">
              <p className="text-[15px] leading-[24px]" style={{ color: "#C7B7D9" }}>
              Custom Label helps build high-quality design, brand-consistent labels for any product in minutes—fully customizable, print-ready, and visually striking.
              </p>
              <p className="text-[14px] leading-[20px]" style={{ color: "#C7B7D9" }}>
                Custom Label, Inc. © 2026
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 xl:gap-12">
            {/* Product */}
            <div className="flex w-[172px] flex-col gap-6 md:w-[120px]">
              <h3 className="font-inter text-[15px] leading-[24px] font-medium text-white">
                Product
              </h3>
              <div className="flex flex-col gap-4">
                <Link
                  href="https://docs.reducto.ai"
                  className="group inline-flex items-center justify-between text-[15px] leading-[24px] transition-colors duration-300"
                  style={{ color: "#DCBFFB" }}
                >
                  Orders
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>

                <Link
                  href="/pricing"
                  className="group inline-flex items-center justify-between text-[15px] leading-[24px] transition-colors duration-300"
                  style={{ color: "#DCBFFB" }}
                >
                  Products
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>

                <Link
                  href="https://reducto.ai/#features"
                  className="group inline-flex items-center justify-between text-[15px] leading-[24px] transition-colors duration-300"
                  style={{ color: "#DCBFFB" }}
                >
                  About
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>

                
              </div>
            </div>

            {/* Repeat Company / Social / Legal using same pattern, just replace links and titles */}

          </div>
        </div>
      </footer>
    </div>
  );
}
