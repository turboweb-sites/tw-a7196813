import { useState, useEffect, useRef } from 'react'
import * as LucideIcons from 'lucide-react'

const Coffee = LucideIcons.Coffee
const Star = LucideIcons.Star
const ArrowRight = LucideIcons.ArrowRight
const Leaf = LucideIcons.Leaf
const Award = LucideIcons.Award
const Users = LucideIcons.Users
const ChevronRight = LucideIcons.ChevronRight
const Clock = LucideIcons.Clock
const MapPin = LucideIcons.MapPin

interface HomeProps {
  onNavigate: (page: string) => void
}

export default function Home({ onNavigate }: HomeProps) {
  const [visible, setVisible] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    setVisible(true)
    
    if (typeof window !== 'undefined') {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-fade-in')
            }
          })
        },
        { threshold: 0.1 }
      )

      document.querySelectorAll('.observe').forEach((el) => {
        if (observerRef.current) {
          observerRef.current.observe(el)
        }
      })
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  const features = [
    {
      icon: Coffee,
      title: 'Свежая обжарка',
      description: 'Обжариваем зёрна каждую неделю, чтобы вы наслаждались свежим ароматом'
    },
    {
      icon: Leaf,
      title: '100% Арабика',
      description: 'Используем только отборные сорта из Эфиопии, Колумбии и Бразилии'
    },
    {
      icon: Award,
      title: 'Профессионалы',
      description: 'Наши бариста — победители российских и международных чемпионатов'
    },
    {
      icon: Users,
      title: 'Уютная атмосфера',
      description: 'Идеальное место для работы, встреч с друзьями или романтических свиданий'
    }
  ]

  const popularDrinks = [
    {
      name: 'Капучино',
      description: 'Классический напиток с нежной молочной пеной',
      price: '250₽',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Латте',
      description: 'Мягкий кофе с большим количеством молока',
      price: '280₽',
      image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Эспрессо',
      description: 'Крепкий концентрированный кофе',
      price: '150₽',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Раф',
      description: 'Авторский напиток с ванилью и сливками',
      price: '320₽',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&q=80&w=400'
    }
  ]

  const testimonials = [
    {
      name: 'Анна Петрова',
      text: 'Лучший кофе в городе! Хожу сюда каждое утро перед работой. Бариста всегда дружелюбные, а атмосфера невероятно уютная.',
      rating: 5
    },
    {
      name: 'Дмитрий Соколов',
      text: 'Отличное место для работы. Быстрый Wi-Fi, удобные столики, вкусный кофе. Провожу здесь по несколько часов каждую неделю.',
      rating: 5
    },
    {
      name: 'Елена Смирнова',
      text: 'Здесь готовят самый вкусный раф в Москве! А ещё обожаю круассаны — всегда свежие и ароматные. Однозначно рекомендую!',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/90 via-amber-800/85 to-amber-900/90" />
        </div>

        {/* Content */}
        <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8 inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <span className="font-medium">Открыты с 2018 года</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Аромат свежего кофе<br />
            <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
              в сердце города
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-amber-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Место, где каждая чашка рассказывает свою историю. 
            Откройте для себя мир настоящего кофе.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => onNavigate('menu')}
              className="group px-10 py-5 bg-white text-amber-900 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all hover:scale-105 hover:shadow-2xl flex items-center gap-3"
            >
              Посмотреть меню
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => onNavigate('contact')}
              className="px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30 hover:border-white/50 hover:scale-105"
            >
              Забронировать столик
            </button>
          </div>

          {/* Quick Info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <Clock className="w-6 h-6 text-amber-300" />
              <div className="text-left">
                <div className="text-amber-200 text-sm font-medium">Режим работы</div>
                <div className="text-white font-bold">Пн-Пт: 08:00 - 22:00</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <MapPin className="w-6 h-6 text-amber-300" />
              <div className="text-left">
                <div className="text-amber-200 text-sm font-medium">Адрес</div>
                <div className="text-white font-bold">ул. Арбат, д. 10</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 text-white rotate-90" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white observe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Почему выбирают нас
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Мы создаём не просто кофе — мы создаём впечатления
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-8 bg-gradient-to-br from-amber-50 to-white rounded-3xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-amber-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Drinks Section */}
      <section className="py-24 bg-gradient-to-br from-amber-50 to-orange-50 observe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Популярные напитки
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Наши гости чаще всего выбирают эти позиции
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularDrinks.map((drink, index) => (
              <div 
                key={index}
                className="group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={drink.image} 
                    alt={drink.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4 px-4 py-2 bg-white rounded-full font-bold text-amber-900">
                    {drink.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {drink.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {drink.description}
                  </p>
                  <button 
                    onClick={() => onNavigate('menu')}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:shadow-lg"
                  >
                    Подробнее
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => onNavigate('menu')}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl font-bold text-lg hover:from-amber-700 hover:to-amber-800 transition-all hover:scale-105 hover:shadow-2xl"
            >
              Смотреть всё меню
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white observe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Отзывы наших гостей
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Нам доверяют тысячи любителей кофе
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl hover:shadow-xl transition-all duration-300 border border-amber-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="font-bold text-gray-900">
                  {testimonial.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 text-white observe">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Готовы попробовать лучший кофе в городе?
          </h2>
          <p className="text-xl text-amber-100 mb-12 leading-relaxed">
            Приходите к нам сегодня и получите скидку 10% на первый заказ
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => onNavigate('contact')}
              className="group px-10 py-5 bg-white text-amber-900 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all hover:scale-105 hover:shadow-2xl flex items-center gap-3"
            >
              Забронировать столик
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('menu')}
              className="px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30 hover:border-white/50 hover:scale-105"
            >
              Посмотреть меню
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}