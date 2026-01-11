import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Icon from '@/components/ui/icon';

export default function AdminPanel() {
  const [orders] = useState([
    {
      id: '12345',
      customer: 'Иван Иванов',
      items: 'Розовый закат × 1',
      total: 3800,
      status: 'new',
      time: '10:30',
      assemblyTime: 15,
    },
    {
      id: '12344',
      customer: 'Мария Петрова',
      items: 'Весенняя радость × 2',
      total: 5900,
      status: 'in_progress',
      time: '10:15',
      assemblyTime: 15,
      progress: 75,
    },
  ]);

  const [products] = useState([
    {
      id: 1,
      name: 'Розовый закат',
      price: 3500,
      stock: 12,
      category: 'Розы',
      assemblyTime: 15,
    },
    {
      id: 2,
      name: 'Весенняя радость',
      price: 2800,
      stock: 8,
      category: 'Тюльпаны',
      assemblyTime: 10,
    },
  ]);

  const stats = [
    { label: 'Новые заказы', value: '5', icon: 'Package', color: 'text-blue-600' },
    { label: 'Выручка за день', value: '₽24,500', icon: 'DollarSign', color: 'text-green-600' },
    { label: 'Товаров в наличии', value: '47', icon: 'Flower2', color: 'text-purple-600' },
    { label: 'Рейтинг магазина', value: '4.9', icon: 'Star', color: 'text-yellow-600' },
  ];

  const getOrderStatus = (status: string) => {
    switch (status) {
      case 'new':
        return { label: 'Новый', variant: 'default' as const };
      case 'in_progress':
        return { label: 'В работе', variant: 'secondary' as const };
      case 'ready':
        return { label: 'Готов', variant: 'outline' as const };
      default:
        return { label: 'Неизвестен', variant: 'outline' as const };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Админ-панель</h1>
              <p className="text-muted-foreground">Цветочная лавка • ул. Ленина, 45</p>
            </div>
            <Button className="bg-gradient-to-r from-primary to-secondary">
              <Icon name="Plus" className="mr-2" size={18} />
              Добавить товар
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon name={stat.icon} size={24} className={stat.color} />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders">
              <Icon name="ShoppingBag" className="mr-2" size={18} />
              Заказы
            </TabsTrigger>
            <TabsTrigger value="products">
              <Icon name="Package" className="mr-2" size={18} />
              Товары
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Icon name="Settings" className="mr-2" size={18} />
              Настройки
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Активные заказы</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>№ Заказа</TableHead>
                      <TableHead>Клиент</TableHead>
                      <TableHead>Товары</TableHead>
                      <TableHead>Сумма</TableHead>
                      <TableHead>Время сборки</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => {
                      const statusInfo = getOrderStatus(order.status);
                      return (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">#{order.id}</TableCell>
                          <TableCell>{order.customer}</TableCell>
                          <TableCell>{order.items}</TableCell>
                          <TableCell className="font-semibold">{order.total.toLocaleString('ru-RU')} ₽</TableCell>
                          <TableCell>{order.assemblyTime} мин</TableCell>
                          <TableCell>
                            <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {order.status === 'new' && (
                                <Button size="sm" className="bg-gradient-to-r from-primary to-secondary">
                                  Принять
                                </Button>
                              )}
                              {order.status === 'in_progress' && (
                                <Button size="sm" variant="outline">
                                  Готово
                                </Button>
                              )}
                              <Button size="sm" variant="ghost">
                                <Icon name="Eye" size={16} />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Каталог товаров</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Название</TableHead>
                      <TableHead>Категория</TableHead>
                      <TableHead>Цена</TableHead>
                      <TableHead>Остаток</TableHead>
                      <TableHead>Время сборки</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell className="font-semibold">{product.price.toLocaleString('ru-RU')} ₽</TableCell>
                        <TableCell>
                          <Badge variant={product.stock > 5 ? 'default' : 'destructive'}>
                            {product.stock} шт
                          </Badge>
                        </TableCell>
                        <TableCell>{product.assemblyTime} мин</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Icon name="Edit" size={16} />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-500">
                              <Icon name="Trash2" size={16} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Информация о магазине</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="shop-name">Название магазина</Label>
                    <Input id="shop-name" defaultValue="Цветочная лавка" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Телефон</Label>
                    <Input id="phone" type="tel" defaultValue="+7 (999) 123-45-67" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="address">Адрес</Label>
                    <Input id="address" defaultValue="ул. Ленина, 45" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="district">Район</Label>
                    <Input id="district" defaultValue="Центральный" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="hours">Режим работы</Label>
                    <Input id="hours" defaultValue="9:00 - 21:00" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="shop@flowers.ru" className="mt-2" />
                  </div>
                </div>
                <Button className="bg-gradient-to-r from-primary to-secondary">
                  <Icon name="Save" className="mr-2" size={18} />
                  Сохранить изменения
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Уведомления</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Уведомления о новых заказах</div>
                    <div className="text-sm text-muted-foreground">Получать push-уведомления</div>
                  </div>
                  <Button variant="outline" size="sm">Включено</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email-уведомления</div>
                    <div className="text-sm text-muted-foreground">Еженедельная статистика</div>
                  </div>
                  <Button variant="outline" size="sm">Включено</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
