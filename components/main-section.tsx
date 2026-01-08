"use client"

import Header from "@/components/Header"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function MainSection() {
  return (
    <>
      <Header />
      <h1 className="mt-16 bg-[#8A1589] block w-full px-4 py-3 text-white text-center text-sm font-medium transition-colors duration-200 hover:bg-[#8A1589] border-b border-[#690F6B]">
        Designed labels. Defined identity.
      </h1>

      <section className="w-full border-b border-divider pt-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-24 text-center lg:grid-cols-2 lg:text-left">

          {/* LEFT: Content */}
          <div className="flex flex-col items-center gap-10 lg:items-start">
            {/* Heading */}
            <h1 className="font-serif text-[48px] font-[470] leading-[60px] tracking-[-0.8px] text-stone-800 md:text-[64px] md:leading-[80px] xl:text-[80px] xl:leading-[90px]">
              Create Labels That Define {" "}
              <span className="font-mono tracking-[-2.4px] text-[#9D17A0]">
                Your Brand {" "}
              </span>
              More Premium.
            </h1>

            {/* Supporting text */}
            <p className="max-w-[440px] font-inter text-[18px] leading-[28px] text-stone-500 md:max-w-[520px] md:text-[20px] md:leading-[32px] lg:max-w-[720px]">
                Build high-quality custom labels for products, packaging, and promotions. Simple tools, flexible designs, and premium results — all in one place.
            </p>

            {/* CTA */}
            <div className="inline-flex gap-4">
              <Button className="h-14 rounded-md border border-[#690F6B] bg-[#9D17A0] px-6 font-inter text-[17px] text-white shadow-[0px_-2px_0px_0px_rgba(255,255,255,0.25)_inset,0px_2px_0px_0px_rgba(255,255,255,0.25)_inset] hover:bg-[linear-gradient(0deg,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.15)_100%)]">
                Get started
              </Button>

              <Button
                variant="outline"
                className="h-14 rounded-md border-stone-300 px-6 font-inter text-[17px] text-stone-700 hover:border-stone-400 hover:text-stone-800"
              >
                View Products
              </Button>
            </div>
          </div>

          {/* RIGHT: Responsive Image */}
          <div className="mx-auto w-full max-w-[520px] lg:max-w-none">
            <picture>
              <source
                media="(min-width: 481px)"
                srcSet="/image.jpeg"
                type="image/jpeg"
              />
              <source
                media="(max-width: 480px)"
                srcSet="/image.jpeg"
                type="image/jpeg"
              />
              <source
                media="(max-width: 400px)"
                srcSet="/image.jpeg"
                type="image/jpeg"
              />
              <source
                media="(max-width: 300px)"
                srcSet="/image.jpeg"
                type="image/jpeg"
              />
              <Image
                src="/image.jpeg"
                alt="Hero Image"
                width={561}
                height={364}
                className="w-full rounded-xl object-contain"
                priority
              />
            </picture>
          </div>

        </div>
      </section>
    </>
  )
}
