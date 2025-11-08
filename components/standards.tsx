import { Navigation, FileCheck, Award } from "lucide-react"

export function Standards() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance">
            От първия километър до крайната дестинация
          </h2>
          <p className="text-xl mb-12 text-primary-foreground/90">
            Cargohub Bulgaria се грижи за вашия товар с внимание, отговорност и професионализъм
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary-foreground/10 rounded-full mb-4">
                <Navigation className="w-8 h-8" />
              </div>
              <p className="text-lg">Проследявате превоза си в реално време чрез GPS</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary-foreground/10 rounded-full mb-4">
                <FileCheck className="w-8 h-8" />
              </div>
              <p className="text-lg">Работим в пълно съответствие с Конвенцията CMR и всички законови изисквания</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary-foreground/10 rounded-full mb-4">
                <Award className="w-8 h-8" />
              </div>
              <p className="text-lg">
                Като член на КАПБ, спазваме най-високите стандарти в международния автомобилен транспорт
              </p>
            </div>
          </div>

          <p className="text-xl mt-12 font-medium">
            С нас вашите стоки са защитени, вашите срокове – спазени, а доверието ви – напълно оправдано.
          </p>
        </div>
      </div>
    </section>
  )
}
