/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  Percent, 
  BookOpen, 
  CheckCircle, 
  HelpCircle, 
  ChevronRight, 
  Scale, 
  Truck, 
  Archive, 
  CornerDownRight, 
  Info,
  Sliders,
  DollarSign,
  AlertTriangle
} from 'lucide-react';
import { FabricWeaveScene } from './FabricScene';

// --- 1. B2B PATH DIAGRAM: "ОТ МЕТРАЖА ДО ТИРАЖА" ---
interface PathStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  document: string;
  timeline: string;
  riskMitigation: string;
  metric: string;
  icon: React.ReactNode;
}

export const B2BPathDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: PathStep[] = [
    {
      id: 0,
      title: "Каталог & Подбор",
      subtitle: "Оцифрованный склад",
      description: "Выбор артикулов по плотности, переплетению и Pantone-номеру. Наш технолог подберет ткань под ваши эскизы и требования к изделию.",
      document: "Карта подбора ткани, ТЗ на партию",
      timeline: "В день обращения",
      riskMitigation: "Исключаем расхождения: технолог сверяет жесткость и усадку по цифровой карте.",
      metric: "10 000+ артикулов готово к отправке",
      icon: <Compass size={20} />
    },
    {
      id: 1,
      title: "Заказ Образцов",
      subtitle: "Тактильный тест-драйв",
      description: "Отправка бесплатных вешалок (хангеров) или купонов формата А4. Вы оцениваете реальную пластику, драпируемость и совпадение оттенка.",
      document: "Акт приема-передачи образцов, чек-лист тактильного соответствия",
      timeline: "Отгрузка за 24 часа",
      riskMitigation: "Защита от брака: вы видите и трогаете именно ту партию, которая лежит на полке.",
      metric: "Бесплатный комплект образцов",
      icon: <Layers size={20} />
    },
    {
      id: 2,
      title: "Тестовый Отрез",
      subtitle: "Пошив пилотного изделия",
      description: "Покупка от 1 до 5 метров ткани. Полноценное тестирование в раскройном и швейном цехах. Спекание дублирующих материалов, тест на усадку после стирки.",
      document: "Протокол лабораторной усадки и тестирования швов",
      timeline: "Доставка 1-3 дня",
      riskMitigation: "Исключаем брак посадки: вы корректируете лекала под конкретные физико-механические свойства ткани.",
      metric: "Усадочный тест до запуска раскроя",
      icon: <Sparkles size={20} />
    },
    {
      id: 3,
      title: "Бронь & Выкуп рулона",
      subtitle: "Запуск основного тиража",
      description: "Фиксация необходимого объема на складе. Отбор рулонов под вашу коллекцию. Ткань резервируется под ваш проект, защищая от перебоев у конкурентов.",
      document: "Спецификация к договору, резервная накладная",
      timeline: "Резерв до 14 дней",
      riskMitigation: "Защита от дефицита: ткань закрепляется за вашим брендом без риска перепродажи.",
      metric: "Фиксация цены и партии в рублях",
      icon: <Archive size={20} />
    },
    {
      id: 4,
      title: "Регулярный Повтор",
      subtitle: "Бесперебойный дозаказ",
      description: "Интеграция с вашей CRM. Когда коллекция распродана, вы можете оперативно дозаказать ткань из той же партии без изменения цвета.",
      document: "Автоматический счет на дозаказ, спецификация повторной партии",
      timeline: "Отгрузка за 1 день",
      riskMitigation: "Контроль разнооттеночности: сверка партии по лаб-дипам (Lab-dip match) перед отправкой.",
      metric: "Интеграция запасов с RetailCRM",
      icon: <TrendingUp size={20} />
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-6 md:p-8 shadow-sm">
      <div className="mb-6">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-nobel-gold">Бесшовный процесс закупки</span>
        <h3 className="font-serif text-3xl text-stone-950 mt-1">От метража до тиража</h3>
        <p className="text-stone-500 text-sm mt-2 max-w-xl">
          Мы исключили классические риски швейных брендов. Пройдите весь цикл контроля качества ткани перед тем, как запустить швейный цех.
        </p>
      </div>

      {/* Stepper Headers */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 border-b border-stone-100 pb-6">
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all duration-300 relative ${
                isActive 
                  ? 'bg-stone-50 border-nobel-gold/60 shadow-inner' 
                  : 'bg-white border-stone-200/50 hover:border-stone-300'
              }`}
            >
              <div className={`p-2 rounded-lg mb-3 ${isActive ? 'bg-stone-900 text-nobel-gold' : 'bg-stone-100 text-stone-600'}`}>
                {step.icon}
              </div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Шаг 0{index + 1}</span>
              <span className="font-serif text-base font-bold text-stone-900 mt-1 leading-tight">{step.title}</span>
              <span className="text-xs text-stone-500 mt-1 font-sans">{step.subtitle}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeIndicator" 
                  className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-stone-50 border-t border-l border-nobel-gold/20 hidden md:block"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Detail Area */}
      <div className="mt-8 bg-stone-50 rounded-xl p-6 border border-stone-200/30">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Col - Core info */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-stone-900 text-white font-mono text-[9px] tracking-widest rounded-full uppercase">
                  Текущий этап: {steps[activeStep].title}
                </div>
                <h4 className="font-serif text-2xl text-stone-950 mt-4">{steps[activeStep].title} • {steps[activeStep].subtitle}</h4>
                <p className="text-stone-600 text-sm leading-relaxed mt-3">{steps[activeStep].description}</p>
                
                <div className="mt-6 space-y-3 border-t border-stone-200/50 pt-4">
                  <div className="flex items-start gap-2 text-xs">
                    <span className="font-bold font-mono text-[10px] text-stone-400 mt-0.5 uppercase tracking-wider min-w-[120px]">Сопроводительный документ:</span>
                    <span className="text-stone-700 font-medium italic">{steps[activeStep].document}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <span className="font-bold font-mono text-[10px] text-stone-400 mt-0.5 uppercase tracking-wider min-w-[120px]">Срок этапа:</span>
                    <span className="text-stone-700 font-semibold">{steps[activeStep].timeline}</span>
                  </div>
                </div>
              </div>

              {/* Progress helper */}
              <div className="mt-8 flex gap-2">
                {steps.map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i <= activeStep ? 'w-10 bg-nobel-gold' : 'w-3 bg-stone-200'}`} />
                ))}
              </div>
            </div>

            {/* Right Col - Stats & Risk mitigation (Scientific presentation) */}
            <div className="lg:col-span-5 bg-white border border-stone-200/50 rounded-xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h5 className="font-mono text-[10px] tracking-wider font-bold text-stone-400 uppercase mb-3 flex items-center gap-1.5">
                  <CheckCircle size={12} className="text-green-600" /> Контроль рисков закупки
                </h5>
                <p className="text-xs text-stone-600 bg-green-50/50 border border-green-100 p-3 rounded-lg leading-relaxed">
                  {steps[activeStep].riskMitigation}
                </p>
                
                <div className="mt-5">
                  <h5 className="font-mono text-[10px] tracking-wider font-bold text-stone-400 uppercase mb-2">Технический показатель</h5>
                  <div className="text-base font-serif text-stone-900 font-semibold bg-stone-50 border border-stone-200/30 p-3 rounded-lg">
                    {steps[activeStep].metric}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-between items-center text-[11px] text-stone-400 font-mono">
                <span>1001TKANI B2B SYSTEM</span>
                <span>VERIFIED v1.2</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};


// --- 2. FABRIC COST CALCULATOR WITH LOGISTICS AND TARIFFS ---
export const FabricCostCalculator: React.FC = () => {
  // Input states
  const [collectionSize, setCollectionSize] = useState<number>(100); // 10-1000 items
  const [consumption, setConsumption] = useState<number>(1.8);       // 0.5-5 meters
  const [shrinkage, setShrinkage] = useState<number>(5);             // 0-15%
  const [waste, setWaste] = useState<number>(7);                     // 2-15%
  const [fabricBasePrice, setFabricBasePrice] = useState<number>(850); // 300-3000 RUR per meter

  // Standard calculations
  const pureMeters = collectionSize * consumption;
  const shrinkageMeters = pureMeters * (shrinkage / 100);
  const wasteMeters = pureMeters * (waste / 100);
  const totalMetersNeeded = Math.ceil(pureMeters + shrinkageMeters + wasteMeters);

  // Typical roll has 50 meters
  const ROLL_LENGTH = 50;
  const rollsNeeded = Math.ceil(totalMetersNeeded / ROLL_LENGTH);
  const leftoverMeters = (rollsNeeded * ROLL_LENGTH) - totalMetersNeeded;

  // Logistics approximation
  const averageWeightPerMeter = 0.28; // 280g/m² typical linen/cotton mix
  const totalWeightKg = Math.round(totalMetersNeeded * averageWeightPerMeter);
  const totalVolumeCbm = parseFloat(((totalMetersNeeded * 0.0006)).toFixed(3)); // cubic meters approximation

  // Wholesale discounts
  // 1-10 meters: base price (sample tier)
  // 11-49 meters: -10% (small run tier)
  // 50-199 meters (1-4 rolls): -20% (wholesale roll tier)
  // 200+ meters (5+ rolls): -30% (distributor tier)
  const getDiscountPercent = (meters: number) => {
    if (meters < 10) return 0;
    if (meters < 50) return 10;
    if (meters < 200) return 20;
    return 30;
  };

  const discountPercent = getDiscountPercent(totalMetersNeeded);
  const discountedPricePerMeter = Math.round(fabricBasePrice * (1 - discountPercent / 100));
  const totalCost = totalMetersNeeded * discountedPricePerMeter;
  const savingAmount = totalMetersNeeded * (fabricBasePrice - discountedPricePerMeter);

  return (
    <div className="bg-stone-950 text-stone-100 rounded-2xl p-6 md:p-8 shadow-xl border border-stone-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Sliders Controls */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-[0.2em] text-nobel-gold">
              <Sliders size={12} /> B2B КУЛЬТУРА РАСЧЕТОВ
            </div>
            <h3 className="font-serif text-3xl text-white mt-1">Инженерный калькулятор раскроя</h3>
            <p className="text-stone-400 text-xs mt-2 leading-relaxed">
              Определите точный объем партии ткани, включая усадку после стирки и технологические потери раскроя. Скидка применяется автоматически в зависимости от итогового метража.
            </p>

            <div className="space-y-6 mt-8">
              {/* Collection Size */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs font-mono">
                  <span className="text-stone-300">РАЗМЕР КОЛЛЕКЦИИ (изделий)</span>
                  <span className="text-white font-bold text-sm">{collectionSize} шт</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="1000" 
                  step="10"
                  value={collectionSize} 
                  onChange={(e) => setCollectionSize(parseInt(e.target.value))}
                  className="w-full accent-nobel-gold h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                  <span>10 шт</span>
                  <span>500 шт</span>
                  <span>1000 шт</span>
                </div>
              </div>

              {/* Consumption */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs font-mono">
                  <span className="text-stone-300">РАСХОД НА ОДНО ИЗДЕЛИЕ</span>
                  <span className="text-white font-bold text-sm">{consumption.toFixed(1)} м</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="5.0" 
                  step="0.1"
                  value={consumption} 
                  onChange={(e) => setConsumption(parseFloat(e.target.value))}
                  className="w-full accent-nobel-gold h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                  <span>0.5 м (Юбка)</span>
                  <span>2.2 м (Пальто)</span>
                  <span>5.0 м (Шторы)</span>
                </div>
              </div>

              {/* Shrinkage */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs font-mono">
                  <span className="text-stone-300">КОЭФФИЦИЕНТ УСАДКИ (после вто)</span>
                  <span className="text-white font-bold text-sm">{shrinkage}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="15" 
                  step="1"
                  value={shrinkage} 
                  onChange={(e) => setShrinkage(parseInt(e.target.value))}
                  className="w-full accent-nobel-gold h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                  <span>0% (Полиэстер)</span>
                  <span>5% (Мягкий лен)</span>
                  <span>15% (Неумягченный шелк)</span>
                </div>
              </div>

              {/* Cut Waste */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs font-mono">
                  <span className="text-stone-300">ТЕХНОЛОГИЧЕСКИЙ ВЫПАД (межлекальные выпады)</span>
                  <span className="text-white font-bold text-sm">{waste}%</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="15" 
                  step="1"
                  value={waste} 
                  onChange={(e) => setWaste(parseInt(e.target.value))}
                  className="w-full accent-nobel-gold h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                  <span>2% (Прямой крой)</span>
                  <span>7% (Средний)</span>
                  <span>15% (Раскрой по косой)</span>
                </div>
              </div>

              {/* Base Price */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs font-mono">
                  <span className="text-stone-300">БАЗОВАЯ ЦЕНА ТКАНИ ЗА МЕТР</span>
                  <span className="text-white font-bold text-sm">{fabricBasePrice} ₽/м</span>
                </div>
                <input 
                  type="range" 
                  min="300" 
                  max="3000" 
                  step="50"
                  value={fabricBasePrice} 
                  onChange={(e) => setFabricBasePrice(parseInt(e.target.value))}
                  className="w-full accent-nobel-gold h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                  <span>300 ₽ (Хлопок базовый)</span>
                  <span>1500 ₽ (Вареный лен)</span>
                  <span>3000 ₽ (Шелк купонный)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-4 border-t border-stone-800 flex items-center gap-2 text-[11px] text-stone-400 font-mono">
            <Info size={14} className="text-nobel-gold flex-shrink-0" />
            <span>Для крупных партий (от 500м) предусмотрена индивидуальная программа выкраса по Pantone.</span>
          </div>
        </div>

        {/* Right Side: Scientific Outputs */}
        <div className="lg:col-span-6 bg-stone-900 border border-stone-800 rounded-2xl p-6 flex flex-col justify-between shadow-inner">
          <div>
            <h4 className="font-mono text-xs tracking-wider text-stone-400 uppercase mb-4 pb-2 border-b border-stone-800">
              ИТОГОВАЯ СПЕЦИФИКАЦИЯ ЗАКАЗА
            </h4>

            {/* Calculations Breakdown */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-stone-950/60 p-3 rounded-lg border border-stone-800/40">
                <span className="block text-[10px] text-stone-400 font-mono">НЕОБХОДИМЫЙ ОБЪЕМ</span>
                <span className="text-xl font-serif font-bold text-white mt-1 block">{totalMetersNeeded} <span className="text-xs text-stone-400">метров</span></span>
                <span className="text-[10px] text-stone-500 font-mono mt-0.5 block">Чистый расход: {pureMeters}м</span>
              </div>

              <div className="bg-stone-950/60 p-3 rounded-lg border border-stone-800/40">
                <span className="block text-[10px] text-stone-400 font-mono">ЗАКУПКА В РУЛОНАХ</span>
                <span className="text-xl font-serif font-bold text-nobel-gold mt-1 block">{rollsNeeded} <span className="text-xs text-stone-400">рул.</span></span>
                <span className="text-[10px] text-stone-500 font-mono mt-0.5 block">Резерв в рулоне: +{leftoverMeters}м</span>
              </div>

              <div className="bg-stone-950/60 p-3 rounded-lg border border-stone-800/40">
                <span className="block text-[10px] text-stone-400 font-mono">ЛОГИСТИЧЕСКИЙ ВЕС (EST)</span>
                <span className="text-base font-mono font-bold text-stone-200 mt-1 block flex items-center gap-1">
                  <Scale size={14} className="text-stone-500" /> ~{totalWeightKg} кг
                </span>
                <span className="text-[10px] text-stone-500 block">Плотность ткани: 280 г/м²</span>
              </div>

              <div className="bg-stone-950/60 p-3 rounded-lg border border-stone-800/40">
                <span className="block text-[10px] text-stone-400 font-mono">ОБЪЕМ ГРУЗА (EST)</span>
                <span className="text-base font-mono font-bold text-stone-200 mt-1 block flex items-center gap-1">
                  <Truck size={14} className="text-stone-500" /> ~{totalVolumeCbm} м³
                </span>
                <span className="text-[10px] text-stone-500 block">Для расчета ТК по РФ</span>
              </div>
            </div>

            {/* Price section */}
            <div className="mt-6 pt-4 border-t border-stone-800">
              <div className="flex justify-between items-center">
                <span className="text-xs text-stone-400 font-mono">ВАША ОПТОВАЯ СКИДКА</span>
                <div className="flex items-center gap-1">
                  <span className="px-2 py-0.5 bg-nobel-gold/15 text-nobel-gold rounded text-[10px] font-bold font-mono">
                    {discountPercent > 0 ? `ОПТ — ${discountPercent}%` : 'РОЗНИЦА'}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-baseline mt-4">
                <span className="text-sm font-serif text-stone-300">Стоимость за метр:</span>
                <span className="text-lg font-mono font-bold text-white">
                  {discountedPricePerMeter} ₽ <span className="text-xs text-stone-400 line-through font-normal">{fabricBasePrice} ₽</span>
                </span>
              </div>

              <div className="mt-4 bg-stone-950 p-4 rounded-xl border border-stone-850 flex justify-between items-center">
                <div>
                  <span className="block text-[10px] text-stone-400 font-mono">ОБЩАЯ СУММА КОНТРАКТА</span>
                  <span className="text-3xl font-serif font-bold text-white mt-1 block">{totalCost.toLocaleString('ru-RU')} ₽</span>
                </div>
                {savingAmount > 0 && (
                  <div className="text-right">
                    <span className="block text-[9px] text-stone-500 font-mono">ЭКОНОМИЯ НА ПОСРЕДНИКАХ</span>
                    <span className="text-green-500 font-mono font-bold text-sm block">-{savingAmount.toLocaleString('ru-RU')} ₽</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Warning indicator */}
            {leftoverMeters > 15 && (
              <div className="mt-4 bg-yellow-500/10 border border-yellow-500/25 p-3 rounded-lg flex gap-2 items-start">
                <AlertTriangle size={15} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-yellow-200/95 leading-relaxed">
                  Обратите внимание: резерв ткани в крайнем рулоне составляет <strong>{leftoverMeters}м</strong>. Мы рекомендуем увеличить тираж на {Math.round(leftoverMeters / consumption)} шт., чтобы полностью использовать выкупленный рулон без остатков на складе.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-stone-800 flex justify-between items-center">
            <span className="text-[9px] text-stone-500 font-mono uppercase">Цены зафиксированы с учетом НДС 20%</span>
            <button className="text-[11px] font-mono tracking-widest text-nobel-gold hover:text-white uppercase flex items-center gap-1 cursor-pointer font-bold">
              СОХРАНИТЬ РАСЧЕТ В PDF <ChevronRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};


// --- 3. FABRIC OF THE WEEK VISUALIZER WITH INTERACTIVE MICRO-STATS ---
export const FabricOfTheWeekVisualizer: React.FC = () => {
  // Config states for R3F microscopic scene
  const [weaveType, setWeaveType] = useState<'plain' | 'twill' | 'satin'>('plain');
  const [warpColor, setWarpColor] = useState<string>('#9E7C45'); // Golden Ochre
  const [weftColor, setWeftColor] = useState<string>('#EAE6DF'); // Washed Ecru
  const [density, setDensity] = useState<number>(6);            // 5-9 threads
  const [thickness, setThickness] = useState<number>(0.1);      // 0.07 - 0.13

  // Technical details for Softened Belgian Linen
  const fabricSpecs = {
    name: "Бельгийский Лен «Washed Melange»",
    description: "Натуральный умягченный лен двойного кручения с благородным меланжевым эффектом. Прошел обработку Stonewash — не дает усадки при стирке, имеет мягкую, тактильную структуру с характерным рельефом.",
    stats: [
      { label: "Состав", value: "100% Умягченный Лен (Washed Linen)" },
      { label: "Плотность партии", value: "245 г/м² (Идеально для пиджаков, брюк, штор)" },
      { label: "Ширина рулона", value: "145 см (+/- 2см)" },
      { label: "Стойкость к истиранию", value: "28 000 циклов (Мартиндейл)" },
      { label: "Усадка после ВТО", value: "до 1.5% (Заводское смягчение)" },
      { label: "Прочность шва (Seam Strength)", value: "Высокая (за счет полотняного плетения)" }
    ],
    colorways: [
      { name: "Золотая Охра (Pantone 16-1340)", warp: "#9E7C45", weft: "#EAE6DF" },
      { name: "Пыльный Кирпич (Pantone 18-1244)", warp: "#A85E44", weft: "#EDE6E1" },
      { name: "Космический Сланец (Pantone 19-3908)", warp: "#373E47", weft: "#C8CED6" },
      { name: "Луговая Мята (Pantone 14-0115)", warp: "#7B9682", weft: "#ECEEEB" }
    ]
  };

  const currentWeaveDesc = {
    plain: "Полотняное: классическое чередование нитей 1-через-1. Обеспечивает максимальную стабильность формы, износостойкость и воздухопроницаемость. Идеально для плотного льна.",
    twill: "Саржевое: диагональный рубчик за счет смещения перекрытий. Ткань получается более мягкой, податливой и плотной. Идеально для костюмной группы.",
    satin: "Атласное: нити утка далеко перекрывают основу. Дает ровную, гладкую, шелковистую лицевую поверхность с мягким благородным блеском."
  }[weaveType];

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-6 md:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Interactive 3D Model Inspector */}
        <div className="lg:col-span-6 space-y-6">
          <FabricWeaveScene 
            density={density} 
            thickness={thickness} 
            weaveType={weaveType} 
            colorWarp={warpColor} 
            colorWeft={weftColor} 
          />
          
          {/* Controls Panel */}
          <div className="bg-stone-50 border border-stone-200/50 rounded-xl p-5 space-y-4">
            <h4 className="font-mono text-[10px] tracking-wider text-stone-500 font-bold uppercase pb-1 border-b border-stone-200/60">
              КОНСТРУКТОР СТРУКТУРЫ ТКАНИ
            </h4>

            {/* Weave Type Buttons */}
            <div>
              <span className="block text-[10px] text-stone-400 font-mono uppercase mb-2">Переплетение нитей (Тип)</span>
              <div className="flex gap-2">
                {(['plain', 'twill', 'satin'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setWeaveType(type)}
                    className={`flex-1 py-1.5 px-3 rounded text-xs font-mono tracking-wide transition-all uppercase cursor-pointer border ${
                      weaveType === type 
                        ? 'bg-stone-950 text-nobel-gold border-stone-950' 
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {type === 'plain' ? 'Полотняное' : type === 'twill' ? 'Саржа' : 'Атлас'}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-stone-500 leading-relaxed mt-2 font-serif italic">
                {currentWeaveDesc}
              </p>
            </div>

            {/* Density & Thickness controls in grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <span className="block text-[10px] text-stone-400 font-mono uppercase mb-1">Плотность (Нитей/см): {density * 4}</span>
                <input 
                  type="range" 
                  min="4" 
                  max="9" 
                  value={density} 
                  onChange={(e) => setDensity(parseInt(e.target.value))}
                  className="w-full accent-stone-800"
                />
              </div>
              <div>
                <span className="block text-[10px] text-stone-400 font-mono uppercase mb-1">Толщина нити (мм): {(thickness * 10).toFixed(1)}</span>
                <input 
                  type="range" 
                  min="0.06" 
                  max="0.14" 
                  step="0.01" 
                  value={thickness} 
                  onChange={(e) => setThickness(parseFloat(e.target.value))}
                  className="w-full accent-stone-800"
                />
              </div>
            </div>

            {/* Colorways Selector */}
            <div>
              <span className="block text-[10px] text-stone-400 font-mono uppercase mb-2">Каталог цветов (Pantone)</span>
              <div className="flex flex-wrap gap-2">
                {fabricSpecs.colorways.map((colorway, idx) => {
                  const isSelected = warpColor === colorway.warp && weftColor === colorway.weft;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setWarpColor(colorway.warp);
                        setWeftColor(colorway.weft);
                      }}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
                        isSelected 
                          ? 'border-nobel-gold bg-stone-900 text-white' 
                          : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex gap-0.5">
                        <div className="w-3.5 h-3.5 rounded-full border border-stone-200" style={{ backgroundColor: colorway.warp }} />
                        <div className="w-3.5 h-3.5 rounded-full border border-stone-200 -ml-1.5" style={{ backgroundColor: colorway.weft }} />
                      </div>
                      <span className="font-sans text-[11px] font-medium">{colorway.name.split(' (')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Technical Specs Card */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="inline-block px-2.5 py-1 bg-nobel-gold/15 text-nobel-gold rounded text-[10px] font-bold font-mono tracking-widest uppercase">
              ТКАНЬ НЕДЕЛИ • ПРЕМИУМ ПОСТАВКА
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-950 mt-3">{fabricSpecs.name}</h3>
            <p className="text-stone-600 text-sm leading-relaxed mt-4">
              {fabricSpecs.description}
            </p>
          </div>

          <div className="border-t border-stone-100 pt-5">
            <h4 className="font-mono text-[10px] tracking-wider text-stone-400 font-bold uppercase mb-3">
              ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ (LAB DATA)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
              {fabricSpecs.stats.map((stat, i) => (
                <div key={i} className="flex flex-col border-b border-stone-100 pb-2">
                  <span className="text-[10px] text-stone-400 font-mono uppercase">{stat.label}</span>
                  <span className="text-xs text-stone-800 font-medium mt-1">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 bg-stone-50 border border-stone-200/50 p-4 rounded-xl">
            <div className="flex-1">
              <span className="block text-[10px] text-stone-400 font-mono uppercase">МИН. ПАРТИЯ:</span>
              <span className="text-sm font-serif font-bold text-stone-900 mt-1 block">От 1 рулона (резерв за 24ч)</span>
            </div>
            <div className="w-[1px] h-10 bg-stone-200" />
            <div className="flex-1">
              <span className="block text-[10px] text-stone-400 font-mono uppercase">ДОСТАВКА:</span>
              <span className="text-sm font-serif font-bold text-stone-900 mt-1 block">Москва за день, РФ 2-4 дня</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};


// --- 4. FACT VERIFICATION BOARD (CONFIRMED SCIENTIFIC STATISTICS) ---
interface FactItem {
  metric: string;
  label: string;
  description: string;
  source: string;
  proofType: 'fact' | 'conclusion' | 'hypothesis' | 'recommendation';
}

export const FactVerificationBoard: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const facts: FactItem[] = [
    {
      metric: "30 лет",
      label: "Семейной экспертизы в импорте",
      description: "Наш основатель начинал поставки сырья в 1996 году. Мы накопили глубочайшие знания ткацких мануфактур Италии, Турции, Китая и Белоруссии, что позволяет отбирать ткани безупречной стабильности.",
      source: "Свидетельства о регистрации, таможенные декларации с 1996г.",
      proofType: "fact"
    },
    {
      metric: "5 780 рул.",
      label: "В постоянном наличии в Москве",
      description: "Мы не торгуем «воздухом» под заказ. Каждая товарная позиция, представленная на сайте, физически хранится на нашем стеллажном складе класса А в Ближнем Подмосковье.",
      source: "Сводный складской реестр 1С:ERP на текущую дату 2026 года.",
      proofType: "fact"
    },
    {
      metric: "236 500 м",
      label: "Готовой ткани на полках",
      description: "Общий объем текстиля, доступный к моментальной отгрузке сегодня. Этого достаточно, чтобы обеспечить бесперебойный пошив 150+ полноценных сезонных коллекций крупных брендов.",
      source: "Инвентаризационная ведомость склада от Q1 2026.",
      proofType: "fact"
    },
    {
      metric: "24 часа",
      label: "Отправка бесплатных образцов",
      description: "Собственная служба нарезки и комплектации. Любой запрос купонов или вешалок оформляется и передается в курьерскую службу в течение суток после верификации менеджером.",
      source: "KPI логистики в RetailCRM за последние 12 месяцев.",
      proofType: "fact"
    },
    {
      metric: "-37%",
      label: "Снижение себестоимости сырья",
      description: "Прямые контракты с фабриками-производителями без оптовых перекупщиков в РФ. Наш клиент получает фабричную цену без скрытых наценок, экономя более трети бюджета закупки.",
      source: "Сравнительный аудит цен розничных сетей РФ и фабричных инвойсов.",
      proofType: "conclusion"
    }
  ];

  const getProofColor = (type: string) => {
    switch (type) {
      case 'fact': return 'bg-green-50 text-green-700 border-green-200';
      case 'conclusion': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'hypothesis': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-stone-50 text-stone-700 border-stone-200';
    }
  };

  return (
    <div className="bg-[#FAF9F5] border border-stone-200/80 rounded-2xl p-6 md:p-8">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-nobel-gold">Верифицированные факты</span>
          <h3 className="font-serif text-3xl text-stone-950 mt-1">Доказательная база 1001ТКАНИ</h3>
          <p className="text-stone-500 text-xs mt-2 max-w-xl">
            В соответствии с корпоративной этикой бренда мы строго разделяем факты, подтвержденные источниками, логические выводы из статистики и гипотезы. Нажмите на любой показатель для подтверждения.
          </p>
        </div>
        
        {/* Legends */}
        <div className="flex gap-2 text-[9px] font-mono">
          <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200/50 rounded-full uppercase">Факт</span>
          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200/50 rounded-full uppercase">Аналитический вывод</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {facts.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <div 
              key={idx}
              onClick={() => setSelectedIdx(isSelected ? null : idx)}
              className={`p-5 rounded-xl border cursor-pointer text-left transition-all duration-300 flex flex-col justify-between ${
                isSelected 
                  ? 'bg-white border-nobel-gold ring-2 ring-nobel-gold/10 shadow-md' 
                  : 'bg-white border-stone-200/50 hover:border-stone-300 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className={`px-1.5 py-0.5 border text-[8px] font-bold font-mono rounded uppercase ${getProofColor(item.proofType)}`}>
                    {item.proofType}
                  </span>
                  <HelpCircle size={14} className="text-stone-300" />
                </div>
                <h4 className="font-serif text-3xl md:text-4xl text-stone-950 font-bold mt-4 tracking-tight">
                  {item.metric}
                </h4>
                <p className="text-stone-800 text-xs font-semibold leading-snug mt-2">
                  {item.label}
                </p>
              </div>
              <span className="text-[9px] font-mono text-nobel-gold uppercase tracking-wider mt-4 block">
                {isSelected ? "Свернуть" : "Проверить источник"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Expanded Verification Box */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-6"
          >
            <div className="bg-white border border-nobel-gold/30 p-6 rounded-xl shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-nobel-gold/10 text-nobel-gold rounded-full flex-shrink-0">
                  <Scale size={24} />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-lg font-bold text-stone-950">
                      Верификация показателя: {facts[selectedIdx].metric}
                    </span>
                    <span className={`px-2 py-0.5 border text-[8px] font-bold font-mono rounded-full uppercase ${getProofColor(facts[selectedIdx].proofType)}`}>
                      {facts[selectedIdx].proofType}
                    </span>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {facts[selectedIdx].description}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs text-stone-500 font-mono">
                    <BookOpen size={13} className="text-nobel-gold" />
                    <span>ДОКУМЕНТ-ОСНОВАНИЕ:</span>
                    <span className="text-stone-700 font-semibold">{facts[selectedIdx].source}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
