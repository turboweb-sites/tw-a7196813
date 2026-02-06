import { useState } from 'react'
import * as LucideIcons from 'lucide-react'

const Coffee = LucideIcons.Coffee
const Leaf = LucideIcons.Leaf
const Flame = LucideIcons.Flame
const Snowflake = LucideIcons.Snowflake
const Croissant = LucideIcons.Croissant
const Star = LucideIcons.Star

interface MenuProps {
  onNavigate: (page: string) => void
}

export default function Menu({ onNavigate }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState('hot')

  const categories = [
    { id: 'hot', label: 'Горячие напитки', icon: Flame },
    { id: 'cold', label: 'Холодные напитки', icon: Snowflake },
    { id: 'food', label: 'Еда', icon: Croissant },
    { id: 'tea', label: 'Чай', icon: Leaf },
  ]

  const menuItems = {
    hot: [
      {
        name: 'Эспрессо',
        description: 'Классический крепкий кофе, 30 мл',
        price: '150₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Американо',
        description: 'Эспрессо с горячей водой, 200 мл',
        price: '180₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Капучино',
        description: 'Эспрессо с взбитым молоком и пеной, 180 мл',
        price: '250₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Латте',
        description: 'Нежный кофе с большим количеством молока, 300 мл',
        price: '280₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Флэт уайт',
        description: 'Двойной эспрессо с микропеной, 180 мл',
        price: '290₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1545665225-b23b99e4d45e?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Раф',
        description: 'Авторский напиток с ванилью и сливками, 250 мл',
        price: '320₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&q=80&w=400'
      },
    ],
    cold: [
      {
        name: 'Колд брю',
        description: 'Кофе холодного заваривания, 300 мл',
        price: '320₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Айс латте',
        description: 'Охлаждённый латте со льдом, 350 мл',
        price: '300₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1517768774-15c9c4b4bda8?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Айс капучино',
        description: 'Охлаждённый капучино со льдом, 300 мл',
        price: '280₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1578374173705-64d6ca8edc9f?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Фраппе',
        description: 'Взбитый кофе со льдом и сливками, 400 мл',
        price: '350₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400'
      },
    ],
    food: [
      {
        name: 'Круассан классический',
        description: 'Свежая выпечка со сливочным маслом',
        price: '180₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Круассан с шоколадом',
        description: 'С начинкой из тёмного шоколада',
        price: '210₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Чизкейк',
        description: 'Нежный творожный десерт',
        price: '290₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Брауни',
        description: 'Шоколадный пирог с орехами',
        price: '260₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Сэндвич с курицей',
        description: 'На чиабатте с соусом песто',
        price: '380₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400'
      },
    ],
    tea: [
      {
        name: 'Английский завтрак',
        description: 'Классический чёрный чай, 400 мл',
        price: '200₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Зелёный жасмин',
        description: 'Ароматный зелёный чай с жасмином, 400 мл',
        price: '220₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Фруктовый микс',
        description: 'Ягодный чай с кусочками фруктов, 400 мл',
        price: '240₽',
        popular: true,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Имбирный',
        description: 'Согревающий чай с имбирём и лимоном, 400 мл',
        price: '250₽',
        popular: false,
        image: 'https://images.unsplash.com/photo-1597318159d70-aeb9b8f82d40?auto=format&fit=crop&q=80&w=400'
      },
    ],
  }

  const currentItems = menuItems[activeCategory as keyof typeof menuItems]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
            <Coffee className="w-5 h-5" />
            <span className="font-medium">Обновлено в январе 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Наше меню
          </h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            Выбирайте из широкого ассортимента напитков и десертов
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <category.icon className="w-5 h-5" />
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentItems.map((item, index) => (
              <div 
                key={index}
                className="group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {item.popular && (
                    <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 bg-amber-500 text-white rounded-full text-sm font-semibold">
                      <Star className="w-4 h-4 fill-white" />
                      Хит
                    </div>
                  )}
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-end justify-between">
                      <h3 className="text-2xl font-bold text-white">
                        {item.name}
                      </h3>
                      <div className="px-4 py-2 bg-white rounded-full font-bold text-amber-900">
                        {item.price}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <button 
                    onClick={() => onNavigate('contact')}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:shadow-lg"
                  >
                    Заказать
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Coffee className="w-16 h-16 mx-auto mb-6 text-amber-600" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Не нашли то, что искали?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Свяжитесь с нами — мы всегда готовы приготовить что-то особенное
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-10 py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl font-bold text-lg hover:from-amber-700 hover:to-amber-800 transition-all hover:scale-105 hover:shadow-2xl"
          >
            Связаться с нами
          </button>
        </div>
      </section>
    </div>
  )
}