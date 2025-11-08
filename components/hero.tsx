"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  const scrollToInquiry = () => {
    const element = document.getElementById("inquiry")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative h-[700px] md:h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-truck-on-european-highway-at-sunset.jpg"
          alt="Truck transport"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/85" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 text-balance">
          Предлагаме решения съобразени с вашите нужди
        </h1>

        <p className="text-lg md:text-2xl leading-relaxed text-white/95 mb-10 max-w-4xl mx-auto text-pretty">
          Cargohub Bulgaria е семейна компания, специализирана в автомобилен транспорт в Европа и Азия. Стоим зад всеки
          превоз с лично отношение и отговорност. Ние вярваме, че доверието, откритата комуникация и професионализмът са
          пътят към дълготрайни партньорства и устойчив транспорт.
        </p>

        <Button
          onClick={scrollToInquiry}
          size="lg"
          className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg"
        >
          Изпрати запитване
        </Button>
      </div>
    </section>
  )
}
