import { Truck, FileText, Shield, Warehouse, Package, Users, Ruler } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Нашите услуги</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Cargohub Bulgaria предлага пълна гама от транспортни и логистични решения – от международен автомобилен
            превоз на цели и частични товари до складиране, проектна логистика и митническо обслужване. Нашата мисия е
            да осигурим надеждност, ефективност и прозрачност на всяка стъпка от транспортния процес.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Automotive Transport */}
          <Card className="transition-all duration-300 hover:shadow-lg hover:border-primary/50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Автомобилен транспорт</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="group p-4 rounded-lg border bg-card hover:bg-accent/50 transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-base">FTL – Цели товари</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Цялостен превоз, когато товарът запълва изцяло камиона. Бърза и директна доставка до Европа, Азия и
                    Близкия изток.
                  </p>
                </div>

                <div className="group p-4 rounded-lg border bg-card hover:bg-accent/50 transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-base">Групажни пратки / LTL</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Подходящо, когато превозвате по-малки количества стока, които не изискват цял камион. Икономично
                    решение с редовни линии и оптимизирани разходи.
                  </p>
                </div>

                <div className="group p-4 rounded-lg border bg-card hover:bg-accent/50 transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors">
                      <Ruler className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-base">Извънгабаритни товари</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Организираме транспортирането на тежки или извънгабаритни единици с мултимодални решения и
                    специализирано оборудване.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Warehousing */}
          <Card className="transition-all duration-300 hover:shadow-lg hover:border-primary/50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Warehouse className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Складиране и логистика</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Предлагаме краткосрочно и дългосрочно съхранение. Гъвкави решения според нуждите и обема на вашия
                бизнес.
              </p>
            </CardContent>
          </Card>

          {/* Customs */}
          <Card className="transition-all duration-300 hover:shadow-lg hover:border-primary/50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Митнически решения</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Обработваме цялата необходима документация, за да избегнете забавяния по границите. В сътрудничество с
                местни експерти осигуряваме гладък внос и и��нос както в рамките на ЕС, така и към източните пазари.
              </p>
            </CardContent>
          </Card>

          {/* Insurance */}
          <Card className="transition-all duration-300 hover:shadow-lg hover:border-primary/50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Застраховка на товара (Insurance)</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Предлагаме допълнителна застраховка тип "all-risk", която осигурява пълна защита на вашата стока по
                време на транспорт. Дори при превоз на високостойностни товари можете да бъдете спокойни – вашата стока
                е защитена.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            Нашият екип е тук, за да ви предложи индивидуално решение за всеки маршрут и всеки товар.
          </p>
        </div>
      </div>
    </section>
  )
}
