"use client"

import { MapPin } from "lucide-react"
import Image from "next/image"

export function Routes() {
  const countries = [
    { name: "България", x: 52, y: 73, isHome: true },
    { name: "Германия", x: 33, y: 42 },
    { name: "Полша", x: 46, y: 43 },
    { name: "Чехия", x: 35, y: 50 },
    { name: "Словакия", x: 40, y: 56 },

    // коригирани:
    { name: "Литва", x: 47, y: 35 },
    { name: "Латвия", x: 47, y: 29 },
    { name: "Естония", x: 46, y: 23 },
    { name: "Турция", x: 71, y: 79 },

    // нови:
    { name: "Грузия", x: 91, y: 59 },   // изток и малко северно от Турция
    { name: "Армения", x: 92, y: 63 },  // изток и малко южно от Турция
  ]

  const homeCountry = countries.find((c) => c.isHome)!
  const destinations = countries.filter((c) => !c.isHome)

  return (
    <section id="routes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-balance">Къде транспортираме?</h2>

          <div className="space-y-6 text-lg leading-relaxed">
            <p className="text-muted-foreground">
              Предлагаме комплексни транспортни услуги между Европа и Азия, включително цялостна организация и
              управление на процеса - от планирането до доставката. Благодарение на собствения ни автопарк или чрез
              широка мрежа от надеждни партньори осигуряваме успешната и навременна доставка на Вашия товар до своята
              дестинация.
            </p>

            <div className="my-8 rounded-lg overflow-hidden border border-border shadow-lg relative">
              <Image
                src="/transport-map.png"
                alt="Карта на транспортните направления - Полша, Германия, Чехия, Словакия, Балтийските страни, Турция, Грузия и Армения"
                width={1400}
                height={900}
                className="w-full h-auto"
                priority
              />

              {/* SVG Overlay for interactive elements */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <style>
                    {`
                      @keyframes pulse-line {
                        0%, 100% { stroke-opacity: 0.6; stroke-width: 0.3; }
                        50% { stroke-opacity: 1; stroke-width: 0.5; }
                      }
                      .route-line {
                        animation: pulse-line 2s ease-in-out infinite;
                      }
                      @keyframes pulse-dot {
                        0%, 100% { r: 1.2; opacity: 0.8; }
                        50% { r: 1.5; opacity: 1; }
                      }
                      .home-dot {
                        animation: pulse-dot 2s ease-in-out infinite;
                      }
                    `}
                  </style>
                </defs>

                {destinations.map((dest, index) => (
                  <line
                    key={`line-${index}`}
                    x1={homeCountry.x}
                    y1={homeCountry.y}
                    x2={dest.x}
                    y2={dest.y}
                    stroke="#3b82f6"
                    strokeDasharray="1,1"
                    className="route-line"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  />
                ))}

                {countries.map((country, index) => (
                  <g key={`country-${index}`} className="pointer-events-auto">
                    <circle
                      cx={country.x}
                      cy={country.y}
                      r={country.isHome ? 1.5 : 1.2}
                      fill={country.isHome ? "#f97316" : "#3b82f6"}
                      className={country.isHome ? "home-dot" : ""}
                      style={{ cursor: "pointer" }}
                    />
                    {/* Tooltip on hover */}
                    <title>{country.name}</title>
                  </g>
                ))}
              </svg>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-xl mb-3">Нашите редовни направления включват:</h3>
                  <p className="text-muted-foreground">
                    Полша, Германия, Чехия, Словакия, Литва, Латвия, Естония, Турция, Грузия и Армения.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center font-medium text-primary text-xl">
              Ако Вашата държава не е в списъка – не се колебайте да ни попитате! Обичаме предизвикателствата и винаги
              намираме пътя към всяка дестинация.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
