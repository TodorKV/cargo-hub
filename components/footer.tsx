import { MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Контакти</h2>

          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5" />
                <span className="font-semibold">Адрес</span>
              </div>
              <p className="text-primary-foreground/90 text-sm">
                BG 6300 Хасково
                <br />
                бул. Съединение 53
                <br />
                ет 1, офис 3
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">Телефон</span>
              </div>
              <a
                href="tel:+359879"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-sm"
              >
                +359 879 XXX XXX
              </a>
            </div>

            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-5 h-5" />
                <span className="font-semibold">Email</span>
              </div>
              <a
                href="mailto:info@cargohubbg.com"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-sm"
              >
                info@cargohubbg.com
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/70">
            <p>&copy; {new Date().getFullYear()} Cargohub Bulgaria. Всички права запазени.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
