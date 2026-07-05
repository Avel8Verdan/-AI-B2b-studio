/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowDown, 
  Menu, 
  X, 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  Sliders, 
  Calculator, 
  ShieldCheck, 
  Mail, 
  Phone, 
  User, 
  FileText, 
  Send, 
  HelpCircle, 
  ArrowRight, 
  Download, 
  ChevronRight,
  Info,
  Layers3,
  Activity,
  FileCheck,
  Sparkles
} from 'lucide-react';
import { FabricHeroScene, FabricDrapeScene } from './components/FabricScene';
import { B2BPathDiagram, FabricCostCalculator, FabricOfTheWeekVisualizer, FactVerificationBoard } from './components/Diagrams';

// Client Segment data structure
interface ClientSegment {
  id: string;
  title: string;
  subtitle: string;
  painPoint: string;
  solution: string;
  contractTerms: string;
  samplePolicy: string;
  badge: string;
  imageColor: string; // fallback visual representation
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState<string>('brands');
  
  // Form States
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    clientType: 'brands',
    selectedFabrics: [] as string[],
    volumeExpected: '50-100m',
    notes: ''
  });
  const [fileAttached, setFileAttached] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [ticketId, setTicketId] = useState<string>('');

  // Drape tester states
  const [drapeFabric, setDrapeFabric] = useState<'silk' | 'linen' | 'wool' | 'jacquard'>('silk');
  const [drapeColor, setDrapeColor] = useState<string>('#C5A059'); // Gold Default

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleFabricToggle = (fabric: string) => {
    setFormData(prev => ({
      ...prev,
      selectedFabrics: prev.selectedFabrics.includes(fabric)
        ? prev.selectedFabrics.filter(f => f !== fabric)
        : [...prev.selectedFabrics, fabric]
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setFileAttached(true);
    setFileName("Техзадание_коллекция_2026.pdf");
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileAttached(true);
      setFileName(e.target.files[0].name);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    
    // Simulate high-grade technological system ticket creation
    setTimeout(() => {
      const generatedId = "1001-B2B-" + Math.floor(100000 + Math.random() * 900000);
      setTicketId(generatedId);
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1800);
  };

  const segments: ClientSegment[] = [
    {
      id: 'brands',
      title: "Бренды одежды",
      subtitle: "Одежда мелкого и среднего опта",
      painPoint: "Разнооттеночность партий при дозаказах и нехватка ткани на складе посреди сезона пошива.",
      solution: "Бронируем рулоны под вашу коллекцию на срок до 14 дней. Верифицируем оттенок по спектрофотометру перед отправкой.",
      contractTerms: "Предоплата 50%, доплата 50% перед отгрузкой со склада в Москве.",
      samplePolicy: "Хангеры (вешалки) всех артикулов бесплатно при подтверждении статуса юрлица.",
      badge: "МОДНЫЙ РИТЕЙЛ",
      imageColor: "from-[#C5A059] to-[#8C6D37]"
    },
    {
      id: 'ateliers',
      title: "Ателье и Сети",
      subtitle: "Индивидуальный пошив премиум-класса",
      painPoint: "Потребность в мелком метраже (от 3 метров) эксклюзивного качества, но по оптовой цене.",
      solution: "Особая программа лояльности. Доступ к пометражной нарезке рулонов от 1 метра с сохранением накопительной оптовой скидки.",
      contractTerms: "Оплата по факту согласования отреза, экспресс-отгрузка день-в-день.",
      samplePolicy: "Полноформатные купоны формата А4 для тактильного теста у клиента.",
      badge: "CRAFT ATELIER",
      imageColor: "from-stone-800 to-stone-950"
    },
    {
      id: 'decorators',
      title: "Текстильные декораторы",
      subtitle: "Оформление премиум интерьеров",
      painPoint: "Жесткие требования к ширине полотна (от 280см) и точности цветопередачи под обои и краску.",
      solution: "Широкоформатный текстиль в наличии. Каталогизированные Pantone-карты для идеальной колеровки интерьера.",
      contractTerms: "Работа под проект, возможность отсрочки платежа постоянным партнерам.",
      samplePolicy: "Бесплатные палетки с образцами шторного и обивочного текстиля.",
      badge: "ИНТЕРЬЕРНЫЙ ДИЗАЙН",
      imageColor: "from-[#8C9088] to-[#4A5048]"
    },
    {
      id: 'uniform',
      title: "Корпоративная униформа",
      subtitle: "HoReCa, отели и крупные корпорации",
      painPoint: "Высокий износ, регулярный пилинг, усадка после промышленных стирок и стирание цвета.",
      solution: "Текстиль повышенной износостойкости (до 50 000 циклов Мартиндейла). Полная химическая сертификация безопасности.",
      contractTerms: "Безналичный расчет с НДС 20%, полный пакет закрывающих документов.",
      samplePolicy: "Тестовые отрезы до 5 метров для отшива опытных образцов сотрудников.",
      badge: "CONTRACT TEXTILES",
      imageColor: "from-[#2A3439] to-[#111A1E]"
    }
  ];

  const currentSegmentData = segments.find(s => s.id === activeSegment) || segments[0];

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Brand Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-3 border-b border-stone-200/20' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 bg-stone-950 rounded-full flex items-center justify-center text-nobel-gold font-serif font-bold text-lg shadow-sm pb-0.5">
              1001
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base tracking-wide text-stone-950 leading-none">
                1000 И ОДНА ТКАНЬ
              </span>
              <span className="text-[9px] font-mono font-bold tracking-widest text-nobel-gold uppercase mt-0.5">
                B2B ПЛАТФОРМА
              </span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-wider text-stone-600 font-semibold">
            <a href="#intro" onClick={scrollToSection('intro')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Проблемы закупки</a>
            <a href="#weekly" onClick={scrollToSection('weekly')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Ткань недели</a>
            <a href="#path" onClick={scrollToSection('path')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Путь заказа</a>
            <a href="#segments" onClick={scrollToSection('segments')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Сегменты</a>
            <a href="#calculator" onClick={scrollToSection('calculator')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Калькулятор расхода</a>
            <a href="#evidence" onClick={scrollToSection('evidence')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Факты</a>
            <a href="#faq" onClick={scrollToSection('faq')} className="hover:text-nobel-gold transition-colors cursor-pointer">FAQ</a>
            <a 
              href="#order-form" 
              onClick={scrollToSection('order-form')}
              className="px-4 py-2 bg-stone-950 text-white font-mono rounded hover:bg-stone-800 transition-colors shadow-sm cursor-pointer border border-stone-800"
            >
              ПОЛУЧИТЬ ОБРАЗЦЫ
            </a>
          </div>

          <button className="lg:hidden text-stone-950 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-6 text-lg font-serif animate-fade-in">
          <a href="#intro" onClick={scrollToSection('intro')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Проблемы закупки</a>
          <a href="#weekly" onClick={scrollToSection('weekly')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Ткань недели</a>
          <a href="#path" onClick={scrollToSection('path')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Путь заказа</a>
          <a href="#segments" onClick={scrollToSection('segments')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Сегменты</a>
          <a href="#calculator" onClick={scrollToSection('calculator')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Калькулятор</a>
          <a href="#evidence" onClick={scrollToSection('evidence')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Доказательства</a>
          <a href="#faq" onClick={scrollToSection('faq')} className="hover:text-nobel-gold transition-colors cursor-pointer">FAQ</a>
          <a 
            href="#order-form" 
            onClick={scrollToSection('order-form')} 
            className="px-6 py-3 bg-stone-900 text-white rounded-md shadow-lg cursor-pointer font-serif font-bold text-sm"
          >
            Заказать набор образцов
          </a>
        </div>
      )}

      {/* Header / Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <FabricHeroScene />
        
        {/* Gradient Overlay for high editorial contrast */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.94)_0%,rgba(249,248,244,0.7)_50%,rgba(249,248,244,0.35)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
          <div className="inline-block mb-4 px-4 py-1.5 border border-nobel-gold text-nobel-gold text-[10px] tracking-[0.3em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/40">
            ОФИЦИАЛЬНЫЙ ТЕКСТИЛЬНЫЙ СКЛАД • МОСКВА
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-8 text-stone-950">
            От метража <br/><span className="italic font-normal text-stone-600">до тиража</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            Цифровой интерфейс текстильного склада готовой продукции в Москве. Оптовые поставки премиальных тканей от 1 рулона с гарантией палитры, веса и усадки.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <a 
              href="#calculator" 
              onClick={scrollToSection('calculator')}
              className="px-8 py-4 bg-stone-950 text-white font-mono text-xs tracking-widest font-bold hover:bg-stone-800 transition-all rounded shadow-md uppercase"
            >
              Расчитать расход партии
            </a>
            <a 
              href="#order-form" 
              onClick={scrollToSection('order-form')}
              className="px-8 py-4 bg-white border border-stone-300 text-stone-800 font-mono text-xs tracking-widest font-bold hover:border-stone-800 transition-all rounded shadow-sm uppercase bg-white/70 backdrop-blur-sm"
            >
              Бесплатные образцы
            </a>
          </div>

          <div className="flex justify-center">
             <a href="#intro" onClick={scrollToSection('intro')} className="group flex flex-col items-center gap-2 text-xs font-mono text-stone-500 hover:text-stone-900 transition-colors cursor-pointer tracking-widest">
                <span>ИССЛЕДОВАТЬ ПРОЕКТ</span>
                <span className="p-2.5 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={14} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        
        {/* SECTION 1: Introduction to Pain Points (The Noise Barrier) */}
        <section id="intro" className="py-24 bg-white border-b border-stone-100">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              <div className="lg:col-span-5">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-stone-400 uppercase">ТЕКСТИЛЬНЫЕ РИСКИ БРЕНДОВ</span>
                <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight text-stone-950 mt-1">«Шум» оптового рынка</h2>
                <div className="w-16 h-1 bg-nobel-gold mb-6"></div>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  Закупка ткани у классических поставщиков часто напоминает лотерею. Текстильные фабрики дают расхождение по Pantone в разных партиях, логисты срывают сроки, а склад внезапно объявляет о дефиците в разгар швейного цикла.
                </p>
                
                {/* Tech Stat Grid */}
                <div className="bg-stone-50 border border-stone-100 p-5 rounded-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-stone-900 uppercase">РИСК РАЗНООТТЕНОЧНОСТИ</h4>
                    <p className="text-stone-500 text-[11px] leading-relaxed mt-0.5">
                      До 18% швейных партий имеют дефекты кроя из-за несовпадения тона основы и рукавов. Мы исключаем это за счет спектрофотометрии.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: The Solution Structure (Scientific & Analytical) */}
              <div className="lg:col-span-7 space-y-8 lg:pl-8">
                <p className="text-lg text-stone-700 font-light leading-relaxed">
                  <span className="text-6xl float-left mr-4 mt-[-6px] font-serif text-nobel-gold font-bold">Н</span>аша B2B Платформа решает эту проблему научным, дата-центричным подходом. Мы оцифровали весь склад готовой продукции, чтобы вы могли управлять текстилем как кодом.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="p-5 border border-stone-200/60 rounded-xl hover:border-stone-300 transition-colors">
                    <div className="p-2.5 bg-stone-100 text-stone-800 rounded-lg w-10 h-10 flex items-center justify-center mb-4">
                      <ShieldCheck size={20} className="text-nobel-gold" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">Абсолютная партионность</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Каждый рулон имеет уникальный цифровой ID. Выкупая ткань, вы получаете текстиль строго из одной партии крашения (Dye-lot match), исключая брак разнооттеночности на изделиях.
                    </p>
                  </div>

                  <div className="p-5 border border-stone-200/60 rounded-xl hover:border-stone-300 transition-colors">
                    <div className="p-2.5 bg-stone-100 text-stone-800 rounded-lg w-10 h-10 flex items-center justify-center mb-4">
                      <FileCheck size={20} className="text-nobel-gold" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">Лабораторные паспорта</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Мы тестируем усадку после ВТО, пилингуемость и стойкость цвета в собственной лаборатории. Каждый рулон сопровождается технологическим паспортом характеристик.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: Dynamic Curated Fabric (Fabric of the week) */}
        <section id="weekly" className="py-24 bg-stone-50">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-nobel-gold uppercase">КУРАТОРСКИЙ ВЫБОР</span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-950 mt-1">Оцифрованный текстиль в деталях</h2>
              <p className="text-stone-500 text-sm leading-relaxed mt-3">
                Попробуйте интерактивный 3D-конструктор структуры нитей. Выберите переплетение, измените толщину или плотность утка и основы, и выберите идеальный оттенок из коллекции.
              </p>
            </div>
            
            <FabricOfTheWeekVisualizer />
          </div>
        </section>

        {/* SECTION 3: Seamless Process Diagram (From meterage to roll) */}
        <section id="path" className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <B2BPathDiagram />
          </div>
        </section>

        {/* SECTION 4: Interactive Drape & Physical Feel Tester (Interactive 3D Simulation) */}
        <section className="py-24 bg-stone-950 text-stone-100 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="w-96 h-96 rounded-full bg-stone-800 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
            <div className="w-96 h-96 rounded-full bg-nobel-gold blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: Drape 3D Scene */}
              <div className="lg:col-span-6">
                <FabricDrapeScene fabricType={drapeFabric} color={drapeColor} />
                
                {/* Microcontrols for the 3D scene */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <span className="block text-[10px] text-stone-400 font-mono uppercase mb-2">МАТЕРИАЛ ДРАПИРОВКИ</span>
                    <select 
                      value={drapeFabric}
                      onChange={(e) => setDrapeFabric(e.target.value as any)}
                      className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-xs font-mono text-stone-300 focus:outline-none focus:border-nobel-gold cursor-pointer"
                    >
                      <option value="silk">Шелк Сатин (Легкий, скользящий)</option>
                      <option value="linen">Бельгийский Лен (Средний, фактурный)</option>
                      <option value="wool">Шерсть Твид (Тяжелый, формоустойчивый)</option>
                      <option value="jacquard">Жаккард Дамаск (Плотный, узорчатый)</option>
                    </select>
                  </div>
                  
                  <div>
                    <span className="block text-[10px] text-stone-400 font-mono uppercase mb-2">КОЛЕР ПАЛИТРЫ</span>
                    <div className="flex gap-2.5 items-center h-[38px] px-2 bg-stone-900 rounded border border-stone-800">
                      {[
                        { name: 'Gold', hex: '#C5A059' },
                        { name: 'Ecru', hex: '#E2DEC9' },
                        { name: 'Ochre', hex: '#9E7C45' },
                        { name: 'Spruce', hex: '#37473E' },
                        { name: 'Slate', hex: '#373E47' },
                      ].map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setDrapeColor(c.hex)}
                          className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${drapeColor === c.hex ? 'scale-110 border-white ring-2 ring-nobel-gold/30' : 'border-transparent opacity-80 hover:opacity-100'}`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Physical & Tactile explanations */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-stone-900 text-nobel-gold text-[10px] font-bold tracking-widest uppercase rounded-full border border-stone-800">
                  <Sparkles size={12} /> ТАКТИЛЬНАЯ УВЕРЕННОСТЬ
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-white">Инспекция падения и пластики ткани</h2>
                <p className="text-stone-400 text-sm leading-relaxed">
                  Разные материалы обладают разной жесткостью на изгиб и удельным весом. С помощью нашего физического симулятора вы можете наглядно изучить, как ткань ведет себя на манекене или стойке.
                </p>
                
                <div className="space-y-4 pt-4 border-t border-stone-800">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-nobel-gold mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="text-stone-200 font-bold text-sm">Сбалансированное драпирование</h4>
                      <p className="text-xs text-stone-500 mt-0.5">Шелк Сатин струится под собственным весом, образуя мягкие фалды, тогда как Шерсть Твид сохраняет архитектурную форму лекал.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-nobel-gold mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="text-stone-200 font-bold text-sm">Сопротивление деформации</h4>
                      <p className="text-xs text-stone-500 mt-0.5">Наш умягченный Лен обладает оптимальным показателем пластичности — он благородно сминается, но быстро восстанавливает форму.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 5: Client Segments (Dynamic visual selector) */}
        <section id="segments" className="py-24 bg-white border-b border-stone-100">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-stone-400 uppercase">МАСШТАБ С ОТВЕТСТВЕННОСТЬЮ</span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-950 mt-1">Решения для каждого бизнеса</h2>
              <p className="text-stone-500 text-sm mt-3">
                Мы разработали отдельные условия поставок и программы лояльности под разные масштабы и типы швейных и текстильных производств.
              </p>
            </div>

            {/* Selector Tabs */}
            <div className="flex flex-col md:flex-row gap-2 justify-center mb-12">
              {segments.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSegment(s.id)}
                  className={`px-6 py-3 rounded-xl border text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    activeSegment === s.id
                      ? 'bg-stone-950 text-nobel-gold border-stone-950 shadow-md'
                      : 'bg-[#FAF9F5] text-stone-600 border-stone-200/60 hover:border-stone-400'
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            {/* Dynamic Segment Detail Box */}
            <div className="bg-stone-50 border border-stone-200/50 rounded-2xl p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left side text detail */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-stone-900 text-nobel-gold rounded text-[9px] font-mono font-bold tracking-wider uppercase">
                    {currentSegmentData.badge}
                  </div>
                  
                  <h3 className="font-serif text-3xl text-stone-950">{currentSegmentData.title} • {currentSegmentData.subtitle}</h3>
                  
                  <div className="space-y-4 pt-4 border-t border-stone-200/80">
                    <div>
                      <span className="block text-[10px] font-mono text-stone-400 uppercase">ОСНОВНАЯ БОЛЬ СЕГМЕНТА:</span>
                      <p className="text-stone-800 text-xs font-medium mt-1 leading-relaxed bg-red-500/5 border border-red-500/10 p-3 rounded-lg text-stone-700">
                        {currentSegmentData.painPoint}
                      </p>
                    </div>

                    <div>
                      <span className="block text-[10px] font-mono text-stone-400 uppercase">НАШЕ ИНЖЕНЕРНОЕ РЕШЕНИЕ:</span>
                      <p className="text-stone-800 text-xs mt-1 leading-relaxed bg-green-500/5 border border-green-500/10 p-3 rounded-lg text-stone-700">
                        {currentSegmentData.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right side contract/sample cards */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-white border border-stone-200/60 p-5 rounded-xl shadow-sm">
                    <span className="block text-[10px] font-mono text-stone-400 uppercase">ПРОГРАММА ОПЛАТЫ И ДОГОВОР:</span>
                    <p className="text-sm font-serif font-bold text-stone-900 mt-2 leading-relaxed">{currentSegmentData.contractTerms}</p>
                  </div>

                  <div className="bg-white border border-stone-200/60 p-5 rounded-xl shadow-sm">
                    <span className="block text-[10px] font-mono text-stone-400 uppercase">ОБЕСПЕЧЕНИЕ ОБРАЗЦАМИ:</span>
                    <p className="text-sm font-serif font-bold text-stone-900 mt-2 leading-relaxed">{currentSegmentData.samplePolicy}</p>
                  </div>

                  <div className="pt-2 text-right">
                    <a 
                      href="#order-form" 
                      onClick={scrollToSection('order-form')}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-nobel-gold hover:text-stone-950 uppercase tracking-wider"
                    >
                      ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ ДЛЯ СЕГМЕНТА <ChevronRight size={14} />
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* SECTION 6: High Fidelity Cost Calculator */}
        <section id="calculator" className="py-24 bg-stone-50">
          <div className="container mx-auto px-6 max-w-7xl">
            <FabricCostCalculator />
          </div>
        </section>

        {/* SECTION 7: Fact Verification Board */}
        <section id="evidence" className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <FactVerificationBoard />
          </div>
        </section>

        {/* SECTION 8: Interactive Callback & Custom Sample Request Form */}
        <section id="order-form" className="py-24 bg-[#FAF9F5] border-t border-stone-200/50">
          <div className="container mx-auto px-6 max-w-4xl">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-nobel-gold uppercase">ЗАКАЗ ПРЕДЛОЖЕНИЯ</span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-950 mt-1">Оформить B2B-запрос</h2>
              <p className="text-stone-500 text-xs mt-2">
                Заполните форму, чтобы заказать бесплатный комплект вешалок (хангеров) или тестовый отрез с согласованием усадки от нашего ведущего технолога.
              </p>
            </div>

            {submitSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-green-500/30 p-8 rounded-2xl shadow-md text-center space-y-6"
              >
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-3xl text-stone-950">Заявка зарегистрирована</h3>
                  <p className="text-stone-500 text-xs font-mono uppercase tracking-widest text-green-700 font-bold">TICKET ID: {ticketId}</p>
                </div>
                <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                  Благодарим за обращение в <strong>1000 и одна ткань B2B</strong>. Наш текстильный технолог проверит ТЗ и свяжется с вами по телефону <strong>{formData.phone}</strong> в течение 24 часов для подтверждения отправки бесплатного тест-пакета.
                </p>
                <div className="pt-4 border-t border-stone-100 max-w-sm mx-auto flex justify-between text-xs text-stone-500 font-mono">
                  <span>Статус: НАЗНАЧЕН ТЕХНОЛОГ</span>
                  <span>Очередь: СЛЕДУЮЩИЙ</span>
                </div>
                <button 
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-2 bg-stone-900 text-white font-mono text-xs rounded hover:bg-stone-800 cursor-pointer"
                >
                  ОФОРМИТЬ НОВЫЙ ЗАПРОС
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="bg-white border border-stone-200/80 p-6 md:p-10 rounded-2xl shadow-sm space-y-6">
                
                {/* Contact grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5 flex items-center gap-1">
                      <User size={12} className="text-nobel-gold" /> ФИО Контактного лица *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Иван Иванов"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5 flex items-center gap-1">
                      <Phone size={12} className="text-nobel-gold" /> Телефон для связи с технологом *
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+7 (999) 123-45-67"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5 flex items-center gap-1">
                      <Mail size={12} /> Email для отправки спецификаций
                    </label>
                    <input 
                      type="email" 
                      placeholder="partner@fashionbrand.ru"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5 flex items-center gap-1">
                      <FileText size={12} /> Название компании / бренда
                    </label>
                    <input 
                      type="text" 
                      placeholder="Linen Atelier Group"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>
                </div>

                {/* Client Type & Target Volume Selector */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <span className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5">Сегмент деятельности</span>
                    <select 
                      value={formData.clientType}
                      onChange={(e) => setFormData({...formData, clientType: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 cursor-pointer"
                    >
                      <option value="brands">Бренд одежды (Опт рулонами)</option>
                      <option value="ateliers">Ателье (Мелкий опт / Нарезка)</option>
                      <option value="decorators">Текстильный декоратор (Проекты)</option>
                      <option value="uniform">Спецодежда / HoReCa (Спецтребования)</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5">Планируемый объем закупки</span>
                    <select 
                      value={formData.volumeExpected}
                      onChange={(e) => setFormData({...formData, volumeExpected: e.target.value})}
                      className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 cursor-pointer"
                    >
                      <option value="samples">Только образцы (До 1м)</option>
                      <option value="50-100m">Небольшая коллекция (50-100м)</option>
                      <option value="100-500m">Средний опт (100-500м / 2-10 рулонов)</option>
                      <option value="500m+">Крупный опт / Выкрас (От 500м / 10+ рулонов)</option>
                    </select>
                  </div>
                </div>

                {/* Fabric Checklist */}
                <div>
                  <span className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-2">Какие артикулы интересуют?</span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {[
                      "Бельгийский Лен",
                      "Шелк Сатин",
                      "Хлопок Поплин",
                      "Шерстяной Твид",
                      "Жаккард",
                      "Вискоза",
                      "Трикотаж",
                      "Спецтекстиль"
                    ].map((fabric) => {
                      const isChecked = formData.selectedFabrics.includes(fabric);
                      return (
                        <button
                          type="button"
                          key={fabric}
                          onClick={() => handleFabricToggle(fabric)}
                          className={`py-2 px-3 rounded-lg border text-xs text-left transition-all flex justify-between items-center cursor-pointer ${
                            isChecked 
                              ? 'bg-stone-900 text-white border-stone-900 font-semibold' 
                              : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300'
                          }`}
                        >
                          <span>{fabric}</span>
                          {isChecked && <CheckCircle2 size={13} className="text-nobel-gold" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tech drawing upload simulation */}
                <div 
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="border-2 border-dashed border-stone-200 hover:border-stone-400 transition-colors bg-stone-50 rounded-xl p-5 text-center cursor-pointer relative"
                >
                  <input 
                    type="file" 
                    onChange={handleFileSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    accept=".pdf,.doc,.docx,.jpg,.png"
                  />
                  <Layers3 size={24} className="text-stone-400 mx-auto mb-2" />
                  {fileAttached ? (
                    <div>
                      <span className="text-xs text-green-600 font-mono font-bold block">ФАЙЛ ПРИКРЕПЛЕН</span>
                      <span className="text-xs text-stone-600 font-mono italic mt-1 block">{fileName}</span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs font-mono font-bold text-stone-700 block">ПЕРЕТАЩИТЕ СЮДА КАРТУ ПОДБОРА ИЛИ ТЗ</span>
                      <span className="text-[10px] text-stone-400 block mt-1">Поддерживаются форматы PDF, DOC, JPG (до 15Мб)</span>
                    </div>
                  )}
                </div>

                {/* Text notes */}
                <div>
                  <label className="block text-[10px] font-mono text-stone-400 font-bold uppercase mb-1.5">Комментарий или спецификация по цветам</label>
                  <textarea 
                    rows={3}
                    placeholder="Укажите Pantone-номера или специфические требования к усадке и ширине..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-stone-50 border border-stone-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-stone-900 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col md:flex-row items-center justify-between gap-4">
                  <p className="text-[10px] text-stone-500 max-w-sm leading-relaxed">
                    Нажимая кнопку, вы подтверждаете согласие на обработку персональных данных в соответствии с регламентом 1001ТКАНИ.
                  </p>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-8 py-4 bg-stone-950 text-white font-mono text-xs font-bold tracking-widest hover:bg-stone-800 transition-all rounded shadow-md uppercase flex items-center gap-2 cursor-pointer ${isSubmitting ? 'opacity-80' : ''}`}
                  >
                    {isSubmitting ? 'РЕГИСТРАЦИЯ ЗАПРОСА...' : 'ОТПРАВИТЬ ЗАПРОС ТЕХНОЛОГУ'} 
                    {!isSubmitting && <Send size={13} className="text-nobel-gold" />}
                  </button>
                </div>

              </form>
            )}

          </div>
        </section>

        {/* SECTION 9: Expert FAQ */}
        <section id="faq" className="py-24 bg-white border-t border-stone-100">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-stone-400 uppercase">СПРАВОЧНАЯ ИНФОРМАЦИЯ</span>
              <h2 className="font-serif text-4xl text-stone-950 mt-1">Профессиональный FAQ</h2>
              <p className="text-stone-500 text-xs mt-2">Глубокие технологические и организационные ответы для наших B2B партнеров.</p>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: "Что такое Lab-dip match и как вы защищаете от разнооттеночности?",
                  a: "Для каждой новой партии ткани мы изготавливаем лабораторные выкрасы (Lab-dips) и отправляем их бренду на утверждение. После этого спектрофотометр сканирует готовую ткань на производстве. Если отклонение цветового коэффициента (Delta E) превышает 0.8, партия бракуется на фабрике и не попадает на наш московский склад."
                },
                {
                  q: "Каковы минимальные объемы заказа?",
                  a: "В нашей платформе нет жестких барьеров. Образцы (вешалки) и купоны формата А4 предоставляются бесплатно. Тестовые отрезы под пошив пилотных образцов коллекции отпускаются от 1 метра. Оптовый тариф со скидкой до 30% активируется автоматически при закупке от 1 рулона (обычно 45-60 метров)."
                },
                {
                  q: "Можно ли зарезервировать ткань без моментальной оплаты?",
                  a: "Да. Вы можете бесплатно забронировать необходимый метраж на срок до 14 календарных дней по спецификации к договору. Это защитит ваш раскройный цех от дефицита, пока вы шьете опытный образец. Ткань гарантированно не будет продана другому клиенту."
                },
                {
                  q: "Каковы сроки доставки по Москве и России?",
                  a: "Отгрузка со склада в Ближнем Подмосковье происходит в течение 24 часов после оплаты. Собственная курьерская служба осуществляет доставку по Москве и области на следующий день. Доставка по РФ осуществляется любыми транспортными компаниями (Деловые Линии, СДЭК, ПЭК) за 2-4 рабочих дня."
                },
                {
                  q: "Предоставляете ли вы сертификаты качества?",
                  a: "Весь наш текстиль проходит обязательную сертификацию Таможенного Союза (EAC). На спецткани, детские ткани и трикотаж предоставляются сертификаты соответствия ГОСТ и протоколы гигиенических испытаний. Документы прикрепляются к бухгалтерской накладной Торг-12."
                }
              ].map((item, idx) => (
                <div key={idx} className="p-5 border border-stone-200/60 rounded-xl hover:border-stone-300 transition-colors">
                  <h4 className="font-serif text-lg font-bold text-stone-950 flex gap-2 items-start">
                    <HelpCircle size={18} className="text-nobel-gold flex-shrink-0 mt-1" />
                    <span>{item.q}</span>
                  </h4>
                  <p className="text-xs text-stone-600 mt-2 pl-6 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: Official Document Center (Research Visualization/Brandbook download rail) */}
        <section className="py-16 bg-[#FAF9F5] border-t border-b border-stone-200/40">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase font-bold">ОФИЦИАЛЬНАЯ ДОКУМЕНТАЦИЯ</span>
                <h3 className="font-serif text-2xl text-stone-950 mt-1">Пакет корпоративных шаблонов</h3>
                <p className="text-stone-500 text-xs mt-1">Загрузите утвержденные спецификации и типовой договор поставки с НДС 20%.</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a 
                  href="#"
                  className="flex items-center gap-2 bg-white border border-stone-200 hover:border-stone-400 transition-all p-3.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase text-stone-800 shadow-sm cursor-pointer"
                >
                  <Download size={14} className="text-nobel-gold" /> Договор_Поставки_1001Ткани.docx
                </a>
                <a 
                  href="#"
                  className="flex items-center gap-2 bg-white border border-stone-200 hover:border-stone-400 transition-all p-3.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase text-stone-800 shadow-sm cursor-pointer"
                >
                  <Download size={14} className="text-nobel-gold" /> Спецификация_Резерва_Шаблон.pdf
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-850">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-stone-950 font-serif font-bold text-base shadow-sm pb-0.5">
                  1001
                </div>
                <span className="font-serif font-bold text-base text-white tracking-wide">
                  1000 И ОДНА ТКАНЬ
                </span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed max-w-xs">
                Поставщик премиального текстиля для швейных производств, брендов одежды и дизайнеров. Прямой импорт без наценок.
              </p>
            </div>

            <div>
              <h5 className="font-mono text-[10px] tracking-wider text-white font-bold uppercase mb-4">РАЗДЕЛЫ КАТАЛОГА</h5>
              <ul className="space-y-2 text-xs font-sans">
                <li><a href="#" className="hover:text-nobel-gold transition-colors">Бельгийские Льны</a></li>
                <li><a href="#" className="hover:text-nobel-gold transition-colors">Костюмный Шелковый Сатин</a></li>
                <li><a href="#" className="hover:text-nobel-gold transition-colors">Итальянские Шерсти & Твиды</a></li>
                <li><a href="#" className="hover:text-nobel-gold transition-colors">Портьерный Жаккард</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-mono text-[10px] tracking-wider text-white font-bold uppercase mb-4">ЮРИДИЧЕСКИЕ ДАННЫЕ</h5>
              <p className="text-xs text-stone-500 leading-relaxed">
                ООО «1000 и Одна Ткань»<br />
                ОГРН: 1167746580924<br />
                ИНН: 7724368910<br />
                КПП: 772401001
              </p>
            </div>

            <div>
              <h5 className="font-mono text-[10px] tracking-wider text-white font-bold uppercase mb-4">КОНТАКТЫ</h5>
              <p className="text-xs text-stone-300">
                Москва, ул. Ткацкая, д. 5, стр. 2<br />
                Тел: +7 (495) 1001-222<br />
                Email: b2b@1001tkani.ru
              </p>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-600">
            <span>© 1996 - 2026 ООО «1000 и Одна Ткань». Все права защищены.</span>
            <div className="flex gap-4 font-mono text-[10px]">
              <a href="#" className="hover:text-stone-400">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</a>
              <span>|</span>
              <a href="#" className="hover:text-stone-400">ПОЛОЖЕНИЕ ОБ ОПТОВЫХ ЦЕНАХ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
