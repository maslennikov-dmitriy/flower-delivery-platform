import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import Icon from '@/components/ui/icon';

export default function Catalog() {
  const [priceRange, setPriceRange] = useState([1000, 10000]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const categories = [
    { id: 'all', name: 'Все букеты', icon: 'Flower2' },
    { id: 'roses', name: 'Розы', icon: 'Heart' },
    { id: 'tulips', name: 'Тюльпаны', icon: 'Flower' },
    { id: 'mixed', name: 'Микс', icon: 'Sparkles' },
    { id: 'wedding', name: 'Свадебные', icon: 'Rings' },
    { id: 'birthday', name: 'На день рождения', icon: 'Gift' },
  ];

  const bouquets = [
    { id: 1, name: 'Розовый закат', price: 3500, category: 'roses', rating: 4.9, reviews: 156, image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg' },
    { id: 2, name: 'Весенняя радость', price: 2800, category: 'tulips', rating: 4.8, reviews: 89, image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg' },
    { id: 3, name: 'Роскошный микс', price: 5200, category: 'mixed', rating: 5.0, reviews: 203, image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/fe39652f-151b-434c-a3d7-f65a402344de.jpg' },
    { id: 4, name: 'Нежность', price: 3200, category: 'roses', rating: 4.7, reviews: 92, image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg' },
    { id: 5, name: 'Солнечный день', price: 2500, category: 'tulips', rating: 4.9, reviews: 134, image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg' },
    { id: 6, name: 'Свадебная мечта', price: 7500, category: 'wedding', rating: 5.0, reviews: 67, image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/fe39652f-151b-434c-a3d7-f65a402344de.jpg' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Каталог букетов</h1>
          <p className="text-xl text-muted-foreground">Более 500 композиций от профессиональных флористов</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Фильтры</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Поиск</label>
                  <div className="relative">
                    <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input placeholder="Найти букет..." className="pl-10" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">Категория</label>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                          selectedCategory === cat.id
                            ? 'bg-primary text-white'
                            : 'hover:bg-muted'
                        }`}
                      >
                        <Icon name={cat.icon} size={18} />
                        <span className="text-sm">{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Цена: {priceRange[0]}₽ - {priceRange[1]}₽
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={500}
                    max={15000}
                    step={500}
                    className="mb-2"
                  />
                </div>

                <Button className="w-full" variant="outline">
                  <Icon name="RotateCcw" className="mr-2" size={18} />
                  Сбросить фильтры
                </Button>
              </div>
            </Card>
          </aside>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="text-muted-foreground">
                Найдено букетов: <span className="font-semibold text-foreground">{bouquets.length}</span>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Сортировка" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Популярные</SelectItem>
                  <SelectItem value="price-asc">Цена: дешёвые</SelectItem>
                  <SelectItem value="price-desc">Цена: дорогие</SelectItem>
                  <SelectItem value="rating">Рейтинг</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {bouquets.map((bouquet) => (
                <Card 
                  key={bouquet.id}
                  className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative group">
                    <img 
                      src={bouquet.image}
                      alt={bouquet.name}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Icon name="Heart" size={18} />
                    </Button>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{bouquet.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Icon name="Star" className="text-yellow-500 fill-yellow-500 mr-1" size={14} />
                          <span>{bouquet.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{bouquet.reviews} отзывов</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-primary">
                        {bouquet.price.toLocaleString('ru-RU')} ₽
                      </div>
                      <Badge variant="secondary">В наличии</Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                      <Icon name="ShoppingCart" className="mr-2" size={18} />
                      В корзину
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
