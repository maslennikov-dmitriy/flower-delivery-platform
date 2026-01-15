import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Icon from '@/components/ui/icon';

interface Shop {
  id: number;
  name: string;
  address: string;
  district: string;
  phone: string;
  latitude: number;
  longitude: number;
  rating: number;
  reviews_count: number;
  working_hours: string;
  isOpen?: boolean;
  distance?: number;
}

export default function Shops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [shops, setShops] = useState<Shop[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    fetchShops();
    loadYandexMaps();
  }, []);

  const fetchShops = async () => {
    try {
      const response = await fetch('https://functions.poehali.dev/4a3e55c0-cccd-405d-b69e-56c4cc3d908a');
      const data = await response.json();
      setShops(data);
    } catch (error) {
      console.error('Ошибка загрузки магазинов:', error);
    }
  };

  const loadYandexMaps = () => {
    if (window.ymaps) {
      setMapLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=YOUR_API_KEY';
    script.async = true;
    script.onload = () => {
      window.ymaps.ready(() => {
        setMapLoaded(true);
        initMap();
      });
    };
    document.head.appendChild(script);
  };

  const initMap = () => {
    const mapElement = document.getElementById('yandex-map');
    if (!mapElement || !window.ymaps) return;

    const map = new window.ymaps.Map('yandex-map', {
      center: [55.751244, 37.618423],
      zoom: 12,
      controls: ['zoomControl', 'fullscreenControl', 'geolocationControl'],
    });

    shops.forEach((shop) => {
      const placemark = new window.ymaps.Placemark(
        [shop.latitude, shop.longitude],
        {
          balloonContent: `
            <div style="padding: 10px;">
              <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">${shop.name}</h3>
              <p style="margin: 4px 0; color: #666;">${shop.address}</p>
              <p style="margin: 4px 0; color: #666;">⭐ ${shop.rating} (${shop.reviews_count} отзывов)</p>
              <p style="margin: 4px 0; color: #666;">🕐 ${shop.working_hours}</p>
              <p style="margin: 4px 0; color: #666;">📞 ${shop.phone}</p>
            </div>
          `,
        },
        {
          preset: 'islands#pinkFlowerIcon',
        }
      );
      map.geoObjects.add(placemark);
    });
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [position.coords.latitude, position.coords.longitude];
          setUserLocation(coords);
          
          if (window.ymaps && mapLoaded) {
            const mapElement = document.getElementById('yandex-map');
            if (mapElement) {
              const map = new window.ymaps.Map('yandex-map', {
                center: coords,
                zoom: 14,
                controls: ['zoomControl', 'fullscreenControl'],
              });

              const userPlacemark = new window.ymaps.Placemark(coords, {}, {
                preset: 'islands#blueCircleDotIcon',
              });
              map.geoObjects.add(userPlacemark);

              shops.forEach((shop) => {
                const placemark = new window.ymaps.Placemark(
                  [shop.latitude, shop.longitude],
                  {
                    balloonContent: `
                      <div style="padding: 10px;">
                        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">${shop.name}</h3>
                        <p style="margin: 4px 0; color: #666;">${shop.address}</p>
                        <p style="margin: 4px 0; color: #666;">⭐ ${shop.rating} (${shop.reviews_count} отзывов)</p>
                        <p style="margin: 4px 0; color: #666;">🕐 ${shop.working_hours}</p>
                        <p style="margin: 4px 0; color: #666;">📞 ${shop.phone}</p>
                      </div>
                    `,
                  },
                  {
                    preset: 'islands#pinkFlowerIcon',
                  }
                );
                map.geoObjects.add(placemark);
              });
            }
          }
        },
        (error) => {
          console.error('Ошибка геолокации:', error);
        }
      );
    }
  };

  useEffect(() => {
    if (mapLoaded && shops.length > 0) {
      initMap();
    }
  }, [mapLoaded, shops]);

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
              <div id="yandex-map" className="h-96 bg-muted relative">
                {!mapLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                    <div className="text-center space-y-4">
                      <Icon name="MapPin" size={64} className="mx-auto text-primary animate-pulse" />
                      <p className="text-lg text-muted-foreground">Загрузка карты...</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 bg-white border-t">
                <Button onClick={getUserLocation} className="w-full sm:w-auto">
                  <Icon name="Navigation" className="mr-2" size={18} />
                  Показать моё местоположение
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shops.map((shop) => {
                const currentHour = new Date().getHours();
                const [openHour] = shop.working_hours.split('-')[0].split(':').map(Number);
                const [closeHour] = shop.working_hours.split('-')[1].split(':').map(Number);
                const isOpen = currentHour >= openHour && currentHour < closeHour;

                return (
                  <Card key={shop.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-xl mb-1">{shop.name}</h3>
                          <p className="text-sm text-muted-foreground">{shop.district}</p>
                        </div>
                        <Badge variant={isOpen ? 'default' : 'secondary'}>
                          {isOpen ? 'Открыто' : 'Закрыто'}
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Icon name="MapPin" size={16} className="text-muted-foreground" />
                          <span>{shop.address}</span>
                        </div>
                        {shop.distance && (
                          <div className="flex items-center gap-2">
                            <Icon name="Navigation" size={16} className="text-muted-foreground" />
                            <span>{shop.distance.toFixed(1)} км от вас</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Icon name="Clock" size={16} className="text-muted-foreground" />
                          <span>{shop.working_hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icon name="Phone" size={16} className="text-muted-foreground" />
                          <span>{shop.phone}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t">
                        <Icon name="Star" size={16} className="text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold">{shop.rating}</span>
                        <span className="text-sm text-muted-foreground">({shop.reviews_count} отзывов)</span>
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
                );
              })}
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