import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import Icon from '@/components/ui/icon';

export default function Profile() {
  const [orders] = useState([
    {
      id: '12345',
      date: '2024-01-10',
      status: 'delivered',
      items: [
        { name: 'Розовый закат', quantity: 1, price: 3500 }
      ],
      total: 3800,
      shop: 'Цветочная лавка',
      deliveryTime: '30 минут',
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg',
    },
    {
      id: '12344',
      date: '2024-01-08',
      status: 'in_progress',
      items: [
        { name: 'Весенняя радость', quantity: 2, price: 2800 }
      ],
      total: 5900,
      shop: 'Флора Арт',
      deliveryTime: '15 минут',
      progress: 75,
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg',
    },
  ]);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'in_progress':
        return { label: 'Готовится', color: 'bg-blue-500', icon: 'Clock' };
      case 'ready':
        return { label: 'Готов', color: 'bg-green-500', icon: 'CheckCircle' };
      case 'delivered':
        return { label: 'Доставлен', color: 'bg-gray-500', icon: 'Check' };
      case 'cancelled':
        return { label: 'Отменён', color: 'bg-red-500', icon: 'X' };
      default:
        return { label: 'Новый', color: 'bg-primary', icon: 'Package' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-3xl font-bold">
              ИИ
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">Иван Иванов</h1>
              <p className="text-muted-foreground mb-4">ivan@example.com • +7 (999) 123-45-67</p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-gradient-to-r from-primary to-secondary">
                  <Icon name="Star" className="mr-1" size={14} />
                  Постоянный клиент
                </Badge>
                <Badge variant="outline">5 заказов</Badge>
              </div>
            </div>
            <Button variant="outline">
              <Icon name="Settings" className="mr-2" size={18} />
              Настройки
            </Button>
          </div>

          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="orders">
                <Icon name="Package" className="mr-2" size={18} />
                Заказы
              </TabsTrigger>
              <TabsTrigger value="favorites">
                <Icon name="Heart" className="mr-2" size={18} />
                Избранное
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-4">
              {orders.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Icon name="Package" size={64} className="mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Нет заказов</h3>
                    <p className="text-muted-foreground mb-6">Начните с выбора букета в каталоге</p>
                    <Button>Перейти в каталог</Button>
                  </CardContent>
                </Card>
              ) : (
                orders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  return (
                    <Card key={order.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <CardTitle className="text-xl mb-2">Заказ #{order.id}</CardTitle>
                            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Icon name="Calendar" size={14} />
                                {new Date(order.date).toLocaleDateString('ru-RU')}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Icon name="Store" size={14} />
                                {order.shop}
                              </span>
                            </div>
                          </div>
                          <Badge className={`${statusInfo.color} text-white border-0`}>
                            <Icon name={statusInfo.icon} className="mr-1" size={14} />
                            {statusInfo.label}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex gap-4">
                          <img
                            src={order.image}
                            alt={order.items[0].name}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="mb-2">
                                <div className="font-medium">{item.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {item.quantity} шт. × {item.price.toLocaleString('ru-RU')} ₽
                                </div>
                              </div>
                            ))}
                            <div className="text-lg font-bold text-primary mt-2">
                              Итого: {order.total.toLocaleString('ru-RU')} ₽
                            </div>
                          </div>
                        </div>

                        {order.status === 'in_progress' && order.progress !== undefined && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Готовность букета</span>
                              <span className="font-semibold">{order.progress}%</span>
                            </div>
                            <Progress value={order.progress} className="h-2" />
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Icon name="Clock" size={14} />
                              <span>Осталось примерно {order.deliveryTime}</span>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          <Button variant="outline" className="flex-1 sm:flex-none">
                            <Icon name="Eye" className="mr-2" size={18} />
                            Детали заказа
                          </Button>
                          {order.status === 'delivered' && (
                            <>
                              <Button variant="outline" className="flex-1 sm:flex-none">
                                <Icon name="RotateCcw" className="mr-2" size={18} />
                                Повторить
                              </Button>
                              <Button variant="outline" className="flex-1 sm:flex-none">
                                <Icon name="MessageSquare" className="mr-2" size={18} />
                                Оставить отзыв
                              </Button>
                            </>
                          )}
                          {order.status === 'in_progress' && (
                            <Button variant="outline" className="text-red-500 hover:text-red-600 flex-1 sm:flex-none">
                              <Icon name="AlertCircle" className="mr-2" size={18} />
                              Открыть спор
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </TabsContent>

            <TabsContent value="favorites">
              <Card>
                <CardContent className="p-12 text-center">
                  <Icon name="Heart" size={64} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Нет избранных букетов</h3>
                  <p className="text-muted-foreground mb-6">Добавляйте понравившиеся букеты в избранное</p>
                  <Button>Перейти в каталог</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
