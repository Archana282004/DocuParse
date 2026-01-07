"use client"

export default function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Layout-aware document parsing",
      description: "Preserves document structure and spatial relationships for accurate data extraction",
    },
    {
      title: "Structured JSON output",
      description: "Direct integration with AI systems through standardized, validated JSON output",
    },
    {
      title: "Reliable OCR for complex documents",
      description: "Advanced optical character recognition handles scans, handwriting, and mixed formats",
    },
    {
      title: "LLM-ready ingestion pipeline",
      description: "Optimized formatting and preprocessing for language model consumption",
    },
  ]

  return (
    <section className="w-full border-b border-divider">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <div className="grid gap-12 sm:grid-cols-2">
          {capabilities.map((capability, index) => (
            <div key={index} className="flex flex-col">
              <div className="mb-3 h-1 w-12 bg-accent"></div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">{capability.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{capability.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
