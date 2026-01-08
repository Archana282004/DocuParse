export default function CTASection() {
  return (
    <section className="mx-auto flex flex-col items-center gap-12 py-12 font-serif md:gap-16 md:py-12 xl:py-30 border-t border-stone-200 bg-[url('https://cdn.reducto.ai/landing-page/backgrounds/cta-grid-pattern-mobile.svg')] bg-cover bg-center bg-no-repeat pt-16 pb-20 md:bg-[url('https://cdn.reducto.ai/landing-page/backgrounds/cta-grid-pattern-tablet.svg')] xl:bg-[url('https://cdn.reducto.ai/landing-page/backgrounds/cta-grid-pattern.svg')]">
      <div className="relative max-w-[400px]">
        <img
          alt="CTA pattern"
          loading="lazy"
          width="1280"
          height="1280"
          decoding="async"
          data-nimg="1"
          className="h-full w-full"
          src="https://cdn.reducto.ai/landing-page/backgrounds/cta-pattern.svg"
          style={{ color: "transparent" }}
        />
        <img
          alt="Reducto logo"
          loading="lazy"
          width="1280"
          height="1280"
          decoding="async"
          data-nimg="1"
          className="absolute top-6 left-1/2 size-[120px] -translate-x-1/2 md:size-[136px]"
          src="https://cdn.reducto.ai/landing-page/logos/cta-reducto-logo.svg"
          style={{ color: "transparent" }}
        />
      </div>

      <header className="xs:px-6 flex w-full max-w-[1280px] px-4 sm:px-8 md:px-16 flex-col items-center text-center gap-8 md:gap-12">
        <div className="flex w-full flex-col justify-center items-center gap-3">
          <div className="text-center max-w-[240px] md:max-w-[340px] xl:max-w-[440px]">
            <h2 className="font-serif text-[48px] font-[470] leading-[60px] text-stone-800 md:text-[64px] md:leading-[80px] xl:text-[80px] xl:leading-[90px]">
              Get started in minutes.
            </h2>
          </div>
        </div>

        <div className="flex flex-col w-full items-center gap-10">
          <div className="inline-flex gap-4">
            <a
              className="inline-flex items-center justify-center font-medium font-inter gap-2.5 transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none bg-brand-02 text-white border border-[#690F6B] hover:bg-[linear-gradient(0deg,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.15)_100%)] shadow-[0px_-2px_0px_0px_rgba(255,255,255,0.25)_inset,0px_2px_0px_0px_rgba(255,255,255,0.25)_inset] disabled:hover:bg-brand-02 disabled:shadow-none py-3 h-14 px-6 text-[17px]"
              href="https://studio.reducto.ai"
              style={{ fontFeatureSettings: '"salt", "ss02"' }}
            >
              Try for free
              <div className="relative size-4 overflow-hidden">
                <div className="absolute inset-0" style={{ transform: "none" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="16"
                    fill="none"
                    viewBox="0 0 17 16"
                    className="size-4"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth="1.5"
                      d="M9.443 3.333 14.109 8l-4.666 4.667M2.609 8h11.084"
                    />
                  </svg>
                </div>
                <div
                  className="absolute inset-0"
                  style={{ transform: "translateX(20px)" }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="16"
                    fill="none"
                    viewBox="0 0 17 16"
                    className="size-4"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth="1.5"
                      d="M9.443 3.333 14.109 8l-4.666 4.667M2.609 8h11.084"
                    />
                  </svg>
                </div>
              </div>
            </a>

            <a
              className="inline-flex items-center justify-center font-medium font-inter gap-2.5 transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none bg-white text-stone-700 border border-stone-300 hover:text-stone-800 hover:border-stone-400 disabled:hover:text-stone-700 disabled:hover:border-stone-300 py-3 h-14 px-6 text-[17px]"
              href="/contact?utm_source=website&utm_medium=request_demo_home"
              style={{ fontFeatureSettings: '"salt", "ss02"' }}
            >
              Request a demo
            </a>
          </div>
        </div>
      </header>
    </section>
  )
}
