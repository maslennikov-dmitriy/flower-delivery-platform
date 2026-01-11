import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navigation from '@/components/Navigation';
import Icon from '@/components/ui/icon';
import { Link } from 'react-router-dom';

export default function Index() {
  const popularBouquets = [
    {
      id: 1,
      name: 'Розовый закат',
      price: 3500,
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg',
      rating: 4.9,
      reviews: 156,
      tag: 'Хит продаж'
    },
    {
      id: 2,
      name: 'Весенняя радость',
      price: 2800,
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg',
      rating: 4.8,
      reviews: 89,
      tag: 'Новинка'
    },
    {
      id: 3,
      name: 'Роскошный микс',
      price: 5200,
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/fe39652f-151b-434c-a3d7-f65a402344de.jpg',
      rating: 5.0,
      reviews: 203,
      tag: 'Premium'
    }
  ];

  const features = [
    {
      icon: 'MapPin',
      title: 'Ближайший магазин',
      description: 'Найдём цветочный магазин рядом с вами на карте'
    },
    {
      icon: 'Sparkles',
      title: 'ИИ-подбор букета',
      description: 'Умный помощник создаст идеальную композицию'
    },
    {
      icon: 'Truck',
      title: 'Быстрая доставка',
      description: 'Курьер привезёт заказ в указанное время'
    },
    {
      icon: 'ShieldCheck',
      title: 'Гарантия качества',
      description: 'Вернём деньги, если букет не понравится'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white">
      <Navigation />

      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-8 animate-fade-in">
              <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0">
                ✨ Платформа №1 для покупки цветов онлайн
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Свежие цветы с доставкой за
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  {' '}30 минут
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Подберите идеальный букет с помощью ИИ-ассистента, закажите у ближайшего магазина и получите свежие цветы от профессиональных флористов
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/assistant">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg h-14 px-8">
                    <Icon name="Sparkles" className="mr-2" size={20} />
                    Подобрать букет
                  </Button>
                </Link>
                <Link to="/catalog">
                  <Button size="lg" variant="outline" className="text-lg h-14 px-8">
                    <Icon name="Flower2" className="mr-2" size={20} />
                    В каталог
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Магазинов</div>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div>
                  <div className="text-3xl font-bold text-secondary">10K+</div>
                  <div className="text-sm text-muted-foreground">Довольных клиентов</div>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div>
                  <div className="text-3xl font-bold text-accent">4.9</div>
                  <div className="text-sm text-muted-foreground">Средний рейтинг</div>
                </div>
              </div>
            </div>
            <div className="flex-1 relative animate-scale-in">
              <div className="relative w-full aspect-square max-w-xl mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl"></div>
                <img 
                  src="https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg"
                  alt="Букет цветов"
                  className="relative rounded-3xl shadow-2xl object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-muted/50 transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white">
                  <Icon name={feature.icon} size={28} />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              Популярные композиции
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">Хиты продаж</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Букеты, которые покупают чаще всего
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularBouquets.map((bouquet, index) => (
              <Card 
                key={bouquet.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative">
                  <img 
                    src={bouquet.image}
                    alt={bouquet.name}
                    className="w-full h-64 object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-white text-primary">
                    {bouquet.tag}
                  </Badge>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{bouquet.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Icon name="Star" className="text-yellow-500 fill-yellow-500 mr-1" size={16} />
                        <span>{bouquet.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{bouquet.reviews} отзывов</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-primary">
                    {bouquet.price.toLocaleString('ru-RU')} ₽
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                    <Icon name="ShoppingCart" className="mr-2" size={18} />
                    В корзину
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/catalog">
              <Button size="lg" variant="outline" className="text-lg">
                Посмотреть все букеты
                <Icon name="ArrowRight" className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Не знаете, что выбрать?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Наш ИИ-помощник подберёт идеальный букет под ваш бюджет и предпочтения за минуту
          </p>
          <Link to="/assistant">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg h-14 px-8">
              <Icon name="Sparkles" className="mr-2" size={20} />
              Попробовать ИИ-помощника
            </Button>
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="text-3xl">🌸</div>
                <span className="text-xl font-bold text-white">FlowerMarket</span>
              </div>
              <p className="text-sm">
                Платформа для покупки цветов онлайн с доставкой от ближайших магазинов
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Покупателям</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/catalog" className="hover:text-white transition-colors">Каталог</Link></li>
                <li><Link to="/shops" className="hover:text-white transition-colors">Магазины</Link></li>
                <li><Link to="/assistant" className="hover:text-white transition-colors">ИИ-помощник</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Флористам</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/admin" className="hover:text-white transition-colors">Регистрация магазина</Link></li>
                <li><Link to="/admin" className="hover:text-white transition-colors">Админ-панель</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Поддержка</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Помощь</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
                <li><a href="#" className="hover:text-white transition-colors">О нас</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© 2024 FlowerMarket. Все права защищены</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
