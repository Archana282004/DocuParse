import MainSection from "@/components/hero-section"
import CapabilitiesSection from "@/components/capabilities-section"
import VideoSection from "@/components/video-section"

export default function Home() {
  return (
    <main className="w-full">
      <MainSection />
      <VideoSection />
      <div className="flex w-full justify-center py-12 md:py-16">
        <div className="h-px w-300 bg-stone-200" />
      </div>

      <CapabilitiesSection />
    </main>
  )
}
