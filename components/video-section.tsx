"use client"

export default function VideoSection() {
  return (
    <section className="w-full">
      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <video autoPlay loop muted playsInline className="w-full h-auto bg-black">
          <source src="/Hero_v004.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  )
}
