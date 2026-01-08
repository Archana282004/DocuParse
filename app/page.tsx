import MainSection from "@/components/main-section"
import VideoSection from "@/components/video-section"
import CTASection from "@/components/capabilities-section"
import CustomLabelInfo from "@/components/customlabelinfo"
import Footer from "@/components/footer"


export default function Home() {
  return (
    <main className="w-full">
      <MainSection />
      <VideoSection />
        <div className="h-px w-full bg-stone-200" />
        <CustomLabelInfo />
      <CTASection />
      <Footer />
    </main>
  )
}
