import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import Icon from '@/components/ui/icon';

export default function Cart() {
  const [cartItems] = useState([
    {
      id: 1,
      name: 'Розовый закат',
      price: 3500,
      quantity: 1,
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg',
      shopName: 'Цветочная лавка',
    },
    {
      id: 2,
      name: 'Весенняя радость',
      price: 2800,
      quantity: 2,
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg',
      shopName: 'Флора Арт',
    },
  ]);

  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = deliveryMethod === 'delivery' ? 300 : 0;
  const total = subtotal + deliveryFee;

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch('https://functions.poehali.dev/19639743-7511-4da2-a16f-500b3d28ff23', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: total,
          description: `Заказ цветов: ${cartItems.map(item => item.name).join(', ')}`,
          return_url: window.location.origin + '/profile',
        }),
      });

      const data = await response.json();

      if (data.confirmation_url) {
        window.location.href = data.confirmation_url;
      } else {
        alert('Ошибка создания платежа. Проверьте настройки ЮKassa.');
      }
    } catch (error) {
      console.error('Ошибка оплаты:', error);
      alert('Ошибка при создании платежа');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Корзина</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Icon name="ShoppingCart" size={64} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Корзина пуста</h3>
                  <p className="text-muted-foreground mb-6">Добавьте букеты из каталога</p>
                  <Button>Перейти в каталог</Button>
                </CardContent>
              </Card>
            ) : (
              cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-xl mb-1">{item.name}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Icon name="Store" size={14} />
                              {item.shopName}
                            </p>
                          </div>
                          <Button variant="ghost" size="icon" className="text-muted-foreground">
                            <Icon name="Trash2" size={20} />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3">
                            <Button variant="outline" size="icon" className="h-8 w-8">
                              <Icon name="Minus" size={16} />
                            </Button>
                            <span className="font-semibold w-8 text-center">{item.quantity}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8">
                              <Icon name="Plus" size={16} />
                            </Button>
                          </div>
                          <div className="text-2xl font-bold text-primary">
                            {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-6">
                <h3 className="font-semibold text-xl">Оформление заказа</h3>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Ваше имя</Label>
                    <Input id="name" placeholder="Иван Иванов" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Телефон</Label>
                    <Input id="phone" type="tel" placeholder="+7 (999) 123-45-67" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="example@mail.ru" className="mt-2" />
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="mb-3 block">Способ получения</Label>
                  <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod} className="space-y-3">
                    <Label
                      htmlFor="delivery"
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        deliveryMethod === 'delivery' ? 'border-primary bg-primary/5' : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value="delivery" id="delivery" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon name="Truck" size={18} />
                          <span className="font-medium">Доставка</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Курьер привезёт за 30-60 минут</p>
                      </div>
                      <span className="font-semibold">300 ₽</span>
                    </Label>
                    <Label
                      htmlFor="pickup"
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        deliveryMethod === 'pickup' ? 'border-primary bg-primary/5' : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value="pickup" id="pickup" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon name="Store" size={18} />
                          <span className="font-medium">Самовывоз</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Заберёте из магазина</p>
                      </div>
                      <span className="font-semibold text-green-600">Бесплатно</span>
                    </Label>
                  </RadioGroup>
                </div>

                {deliveryMethod === 'delivery' && (
                  <div>
                    <Label htmlFor="address">Адрес доставки</Label>
                    <Input id="address" placeholder="ул. Ленина, д. 45, кв. 12" className="mt-2" />
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Товары:</span>
                    <span>{subtotal.toLocaleString('ru-RU')} ₽</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Доставка:</span>
                    <span>{deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee} ₽`}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Итого:</span>
                    <span className="text-primary">{total.toLocaleString('ru-RU')} ₽</span>
                  </div>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  <Icon name="CreditCard" className="mr-2" size={20} />
                  {isProcessing ? 'Обработка...' : 'Оплатить онлайн'}
                </Button>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="ShieldCheck" size={16} />
                  <span>Безопасная онлайн-оплата</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}