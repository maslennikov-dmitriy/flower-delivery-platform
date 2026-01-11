import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Icon from '@/components/ui/icon';

export default function Assistant() {
  const [step, setStep] = useState(1);
  const [budget, setBudget] = useState([5000]);
  const [occasion, setOccasion] = useState('');
  const [style, setStyle] = useState('');
  const [preferences, setPreferences] = useState('');

  const occasions = [
    { id: 'birthday', name: 'День рождения', icon: 'Gift' },
    { id: 'wedding', name: 'Свадьба', icon: 'Rings' },
    { id: 'anniversary', name: 'Годовщина', icon: 'Heart' },
    { id: 'romance', name: 'Романтика', icon: 'Flower' },
    { id: 'gratitude', name: 'Благодарность', icon: 'ThumbsUp' },
    { id: 'other', name: 'Другое', icon: 'MoreHorizontal' },
  ];

  const styles = [
    { id: 'classic', name: 'Классический', description: 'Традиционные композиции', color: 'from-rose-400 to-pink-500' },
    { id: 'modern', name: 'Современный', description: 'Минимализм и креатив', color: 'from-purple-400 to-indigo-500' },
    { id: 'rustic', name: 'Рустик', description: 'Природная эстетика', color: 'from-green-400 to-emerald-500' },
    { id: 'luxury', name: 'Премиум', description: 'Роскошные букеты', color: 'from-amber-400 to-orange-500' },
  ];

  const recommendations = [
    {
      id: 1,
      name: 'Элегантная классика',
      price: 4800,
      match: 95,
      description: 'Букет из роз и эвкалипта в классическом стиле',
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg',
    },
    {
      id: 2,
      name: 'Весеннее настроение',
      price: 4500,
      match: 88,
      description: 'Яркие тюльпаны с зеленью',
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg',
    },
    {
      id: 3,
      name: 'Роскошный микс',
      price: 5200,
      match: 92,
      description: 'Премиальная композиция из роз и лилий',
      image: 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/fe39652f-151b-434c-a3d7-f65a402344de.jpg',
    },
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <Badge className="bg-gradient-to-r from-primary to-secondary text-white mb-4">
              <Icon name="Sparkles" className="mr-1" size={14} />
              ИИ-ассистент
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Подбор идеального букета</h1>
            <p className="text-xl text-muted-foreground">Ответьте на несколько вопросов, и мы создадим композицию специально для вас</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      i <= step ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i < step ? <Icon name="Check" size={20} /> : i}
                  </div>
                  {i < 4 && (
                    <div className={`flex-1 h-1 mx-2 rounded ${i < step ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-muted'}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Бюджет</span>
              <span>Повод</span>
              <span>Стиль</span>
              <span>Детали</span>
            </div>
          </div>

          {step === 1 && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Какой у вас бюджет?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div>
                  <div className="text-4xl font-bold text-primary mb-6 text-center">
                    {budget[0].toLocaleString('ru-RU')} ₽
                  </div>
                  <Slider
                    value={budget}
                    onValueChange={setBudget}
                    min={1000}
                    max={15000}
                    step={500}
                    className="mb-4"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>1 000 ₽</span>
                    <span>15 000 ₽</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Button variant="outline" onClick={() => setBudget([3000])}>
                    до 3 000 ₽
                  </Button>
                  <Button variant="outline" onClick={() => setBudget([5000])}>
                    до 5 000 ₽
                  </Button>
                  <Button variant="outline" onClick={() => setBudget([10000])}>
                    до 10 000 ₽
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>По какому поводу букет?</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={occasion} onValueChange={setOccasion} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {occasions.map((occ) => (
                    <Label
                      key={occ.id}
                      htmlFor={occ.id}
                      className={`flex flex-col items-center space-y-3 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        occasion === occ.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value={occ.id} id={occ.id} className="sr-only" />
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        occasion === occ.id ? 'bg-gradient-to-br from-primary to-secondary text-white' : 'bg-muted'
                      }`}>
                        <Icon name={occ.icon} size={24} />
                      </div>
                      <span className="font-medium text-center">{occ.name}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Какой стиль вам нравится?</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={style} onValueChange={setStyle} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {styles.map((st) => (
                    <Label
                      key={st.id}
                      htmlFor={st.id}
                      className={`flex items-start space-x-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        style === st.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value={st.id} id={st.id} className="mt-1" />
                      <div className="flex-1">
                        <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${st.color} mb-3`}></div>
                        <h3 className="font-semibold text-lg mb-1">{st.name}</h3>
                        <p className="text-sm text-muted-foreground">{st.description}</p>
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Дополнительные пожелания</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="mb-2 block">Расскажите о своих предпочтениях</Label>
                  <Textarea
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    placeholder="Например: предпочитаю пастельные тона, хочу добавить лаванду, букет для молодой девушки..."
                    className="min-h-32"
                  />
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4">Ваши параметры:</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Бюджет:</span>
                      <span className="font-semibold">{budget[0].toLocaleString('ru-RU')} ₽</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Повод:</span>
                      <span className="font-semibold">{occasions.find((o) => o.id === occasion)?.name || '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Стиль:</span>
                      <span className="font-semibold">{styles.find((s) => s.id === style)?.name || '-'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg"
                    onClick={() => setStep(5)}
                  >
                    <Icon name="Sparkles" className="mr-2" size={20} />
                    Подобрать букеты
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 5 && (
            <div className="space-y-6 animate-fade-in">
              <Card className="bg-gradient-to-br from-primary to-secondary text-white">
                <CardContent className="p-8 text-center">
                  <Icon name="Sparkles" size={48} className="mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Подбор завершён!</h2>
                  <p className="text-lg opacity-90">Мы нашли {recommendations.length} идеальных букета для вас</p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((rec, index) => (
                  <Card key={rec.id} className="overflow-hidden hover:shadow-xl transition-all animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="relative">
                      <img src={rec.image} alt={rec.name} className="w-full h-48 object-cover" />
                      <Badge className="absolute top-4 right-4 bg-white text-primary">
                        {rec.match}% совпадение
                      </Badge>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div>
                        <h3 className="font-semibold text-xl mb-2">{rec.name}</h3>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                      <div className="text-2xl font-bold text-primary">
                        {rec.price.toLocaleString('ru-RU')} ₽
                      </div>
                      <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                        <Icon name="ShoppingCart" className="mr-2" size={18} />
                        В корзину
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center">
                <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                  <Icon name="RotateCcw" className="mr-2" size={18} />
                  Начать заново
                </Button>
              </div>
            </div>
          )}

          {step < 5 && (
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handleBack} disabled={step === 1}>
                <Icon name="ChevronLeft" className="mr-2" size={18} />
                Назад
              </Button>
              <Button onClick={handleNext} className="bg-gradient-to-r from-primary to-secondary">
                Далее
                <Icon name="ChevronRight" className="ml-2" size={18} />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
