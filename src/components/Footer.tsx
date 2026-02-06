import * as LucideIcons from 'lucide-react'

const Coffee = LucideIcons.Coffee
const MapPin = LucideIcons.MapPin
const Phone = LucideIcons.Phone
const Mail = LucideIcons.Mail
const Clock = LucideIcons.Clock
const Instagram = LucideIcons.Instagram
const Heart = LucideIcons.Heart

interface FooterProps {
  setCurrentPage: (page: string) => void
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl">
                <Coffee className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Кофейня "Уют"</h3>
                <p className="text-xs text-amber-200 tracking-wider">COFFEE & ATMOSPHERE</p>
              </div>
            </div>
            <p className="text-amber-100 leading-relaxed">
              Место, где каждая чашка кофе — это маленькое произведение искусства, 
              а каждый гость — часть нашей уютной семьи.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-amber-100 uppercase tracking-wider">
              Навигация
            </h4>
            <nav className="space-y-3">
              {[
                { id: 'home', label: 'Главная' },
                { id: 'menu', label: 'Меню' },
                { id: 'contact', label: 'Контакты' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className="block text-amber-100 hover:text-white transition-colors hover:translate-x-1 transform duration-200"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-amber-100 uppercase tracking-wider">
              Контакты
            </h4>
            <div className="space-y-4">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-amber-100 hover:text-white transition-colors group"
              >
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>г. Москва, ул. Арбат, д. 10</span>
              </a>
              
              <a 
                href="tel:+74951234567"
                className="flex items-center gap-3 text-amber-100 hover:text-white transition-colors group"
              >
                <Phone className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>+7 (495) 123-45-67</span>
              </a>
              
              <a 
                href="mailto:info@coffeeuyt.ru"
                className="flex items-center gap-3 text-amber-100 hover:text-white transition-colors group"
              >
                <Mail className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>info@coffeeuyt.ru</span>
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-amber-100 uppercase tracking-wider">
              Режим работы
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-amber-200" />
                <div className="space-y-1 text-amber-100">
                  <p className="font-medium">Пн-Пт: 08:00 - 22:00</p>
                  <p className="font-medium">Сб-Вс: 09:00 - 23:00</p>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                <p className="text-sm text-amber-100 leading-relaxed">

                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-amber-200">
            <p className="flex items-center gap-2">
              © {currentYear} Кофейня "Уют". Все права защищены.
            </p>
            <p className="flex items-center gap-2">
              Создано с <Heart className="w-4 h-4 text-red-400 fill-current" /> и кофе
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}