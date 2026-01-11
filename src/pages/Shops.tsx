import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Icon from '@/components/ui/icon';

export default function Shops() {
  const [searchQuery, setSearchQuery] = useState('');

  const shops = [
    {
      id: 1,
      name: 'Цветочная лавка',
      address: 'ул. Ленина, 45',
      district: 'Центральный',
      distance: 0.8,
      rating: 4.9,
      reviews: 234,
      workingHours: '9:00 - 21:00',
      phone: '+7 (999) 123-45-67',
      isOpen: true,
    },
    {
      id: 2,
      name: 'Флора Арт',
      address: 'пр. Мира, 128',
      district: 'Советский',
      distance: 1.2,
      rating: 4.8,
      reviews: 189,
      workingHours: '8:00 - 22:00',
      phone: '+7 (999) 234-56-78',
      isOpen: true,
    },
    {
      id: 3,
      name: 'Букет Экспресс',
      address: 'ул. Пушкина, 89',
      district: 'Железнодорожный',
      distance: 2.5,
      rating: 4.7,
      reviews: 156,
      workingHours: '10:00 - 20:00',
      phone: '+7 (999) 345-67-89',
      isOpen: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Магазины цветов</h1>
          <p className="text-xl text-muted-foreground">Найдите ближайший к вам цветочный магазин</p>
        </div>

        <Tabs defaultValue="map" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="map">
              <Icon name="Map" className="mr-2" size={18} />
              На карте
            </TabsTrigger>
            <TabsTrigger value="list">
              <Icon name="List" className="mr-2" size={18} />
              Списком
            </TabsTrigger>
          </TabsList>

          <div className="mb-6">
            <div className="relative max-w-xl">
              <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Поиск магазина по названию..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </div>

          <TabsContent value="map" className="space-y-6">
            <Card className="overflow-hidden">
              <div className="h-96 bg-muted flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10"></div>
                <div className="relative text-center space-y-4">
                  <Icon name="MapPin" size={64} className="mx-auto text-primary" />
                  <p className="text-lg text-muted-foreground">Интерактивная карта магазинов</p>
                  <Button>
                    <Icon name="Navigation" className="mr-2" size={18} />
                    Определить моё местоположение
                  </Button>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shops.map((shop) => (
                <Card key={shop.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-xl mb-1">{shop.name}</h3>
                        <p className="text-sm text-muted-foreground">{shop.district} район</p>
                      </div>
                      <Badge variant={shop.isOpen ? 'default' : 'secondary'}>
                        {shop.isOpen ? 'Открыто' : 'Закрыто'}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Icon name="MapPin" size={16} className="text-muted-foreground" />
                        <span>{shop.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Navigation" size={16} className="text-muted-foreground" />
                        <span>{shop.distance} км от вас</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Clock" size={16} className="text-muted-foreground" />
                        <span>{shop.workingHours}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Phone" size={16} className="text-muted-foreground" />
                        <span>{shop.phone}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Icon name="Star" size={16} className="text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">{shop.rating}</span>
                      <span className="text-sm text-muted-foreground">({shop.reviews} отзывов)</span>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-gradient-to-r from-primary to-secondary">
                        Выбрать магазин
                      </Button>
                      <Button variant="outline" size="icon">
                        <Icon name="ExternalLink" size={18} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            {shops.map((shop) => (
              <Card key={shop.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-2xl mb-1">{shop.name}</h3>
                          <p className="text-muted-foreground">{shop.district} район</p>
                        </div>
                        <Badge variant={shop.isOpen ? 'default' : 'secondary'} className="ml-4">
                          {shop.isOpen ? 'Открыто' : 'Закрыто'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Icon name="MapPin" size={16} className="text-muted-foreground" />
                          <span>{shop.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Icon name="Navigation" size={16} className="text-muted-foreground" />
                          <span>{shop.distance} км от вас</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Icon name="Clock" size={16} className="text-muted-foreground" />
                          <span>{shop.workingHours}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Icon name="Phone" size={16} className="text-muted-foreground" />
                          <span>{shop.phone}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Icon name="Star" size={18} className="text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold text-lg">{shop.rating}</span>
                        <span className="text-muted-foreground">({shop.reviews} отзывов)</span>
                      </div>
                    </div>

                    <div className="flex lg:flex-col gap-2">
                      <Button className="lg:w-40 bg-gradient-to-r from-primary to-secondary">
                        Выбрать магазин
                      </Button>
                      <Button variant="outline" className="lg:w-40">
                        <Icon name="ExternalLink" className="mr-2" size={18} />
                        На карте
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
