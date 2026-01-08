"use client"

export default function CustomLabelInfo() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 flex flex-col items-center gap-12 font-sans bg-white-50">
      {/* Header */}
      <header className="text-center flex flex-col gap-4">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800">
          Create Your Custom Labels
        </h1>
        <p className="text-stone-600 text-lg md:text-xl max-w-2xl mx-auto">
          Design unique, high-quality labels for your products in minutes. 
          Choose from templates, customize colors, fonts, and images, 
          and make your brand stand out.
        </p>
      </header>

      {/* Details Section */}
      <div className="grid md:grid-cols-3 gap-8 w-full">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2907/2907763.png"
            alt="Templates"
            className="h-16 w-16 mb-4"
          />
          <h3 className="text-xl font-semibold text-stone-800 mb-2">
            Pre-made Templates
          </h3>
          <p className="text-stone-600">
            Start quickly with professionally designed label templates tailored to your product type.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1828/1828919.png"
            alt="Customize"
            className="h-16 w-16 mb-4"
          />
          <h3 className="text-xl font-semibold text-stone-800 mb-2">
            Fully Customizable
          </h3>
          <p className="text-stone-600">
            Change fonts, colors, icons, and images to create labels that perfectly reflect your brand.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2910/2910762.png"
            alt="Export"
            className="h-16 w-16 mb-4"
          />
          <h3 className="text-xl font-semibold text-stone-800 mb-2">
            Export & Print
          </h3>
          <p className="text-stone-600">
            Download your labels in high resolution or print directly for professional packaging.
          </p>
        </div>
      </div>

      
    </section>
  )
}
