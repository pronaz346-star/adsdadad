/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PawPrint, 
  Calendar, 
  LayoutGrid, 
  Star, 
  Play, 
  HeartPulse, 
  Microscope, 
  Scissors, 
  Syringe, 
  MessageCircleQuestion, 
  ArrowRight, 
  PhoneCall,
  Facebook,
  Twitter,
  Instagram,
  Menu,
  X
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const PawPath = ({ className }: { className?: string }) => (
  <div className={`absolute pointer-events-none opacity-20 ${className}`}>
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <PawPrint className="w-12 h-12 text-brand-primary rotate-12 mb-8 ml-4" />
      <PawPrint className="w-10 h-10 text-brand-primary -rotate-12 mb-8 ml-12" />
      <PawPrint className="w-14 h-14 text-brand-primary rotate-45 mb-8 ml-2" />
      <PawPrint className="w-12 h-12 text-brand-primary -rotate-45 mb-8 ml-10" />
    </motion.div>
  </div>
);

export default function App() {
  const [lang, setLang] = useState<'EN' | 'UZ' | 'RU'>('EN');

  const translations = {
    EN: {
      services: 'Services',
      about: 'About Us',
      team: 'Team',
      contact: 'Contact',
      book: 'Book Appointment',
      heroBadge: "Tashkent's most trusted vet clinic",
      heroTitle: 'Trusted veterinary care,',
      heroTitleEmph: 'done right.',
      heroSub: 'Warm, professional veterinary care for dogs, cats, and all beloved companions. No rush, no formalities — just love and expertise.',
      viewServices: 'View All Services',
      rating: 'Client Rating',
      aboutLabel: 'About Us',
      aboutTitleEmph: 'Compassionate',
      aboutTitleRest: ' veterinary care your pet can trust.',
      aboutP1: 'MyVet was built on one simple belief: every animal deserves real care, and every owner deserves peace of mind. No rush. No formalities. Just genuine attention to your pet\'s wellbeing.',
      aboutP2: 'Based in Tashkent, we\'ve been serving families across Uzbekistan with certified specialists, modern equipment, and a warm atmosphere that makes your pet feel safe.',
      vision: 'Our Vision',
      mission: 'Our Mission',
      missionP: 'Our mission is to provide exceptional veterinary care through personalized services and advanced treatments.',
      servicesLabel: 'Services',
      servicesTitle: 'Our',
      servicesTitleEmph: 'Veterinary',
      servicesTitleRest: ' Services',
      teamLabel: 'Team Members',
      teamTitle: 'Meet Our',
      teamTitleEmph: 'Expert',
      teamTitleRest: ' Veterinarians',
      benefitsLabel: 'Benefits',
      benefitsTitle: 'Why Pet Owners',
      benefitsTitleEmph: 'Trust Us',
      benefitsP: 'At our clinic, we blend years of veterinary expertise with genuine compassion to deliver care that goes beyond treatment.',
      benefit1Title: 'Certified Vets',
      benefit1Desc: 'Our team of highly qualified veterinarians brings years of hands-on experience.',
      benefit2Title: '24/7 Emergency Support',
      benefit2Desc: 'Whether it\'s a late-night injury or sudden illness, we are ready.',
      benefit3Title: 'Modern Facilities',
      benefit3Desc: 'We combine the latest medical technology with advanced diagnostic tools.',
      faqLabel: 'Book Visit',
      faqTitle: 'Frequently Asked',
      faqTitleEmph: 'Questions',
      helpTitle: 'We\'re here to help with all your pet care concerns.',
      helpSub: 'Our team will respond quickly with the best advice for your furry friend.',
      contactUs: 'Contact Us',
      emergencyLabel: 'Need Immediate Help?',
      formTitle: 'Book an appointment',
      formName: 'Your name',
      formNamePh: 'Full name',
      formPhone: 'Phone',
      formService: 'Service',
      formServicePh: 'Select a service',
      formMsg: 'Message',
      formMsgPh: 'Tell us about your pet...',
      formSubmit: 'Send Request 🐾',
      newsletterTitle: 'Subscribe Newsletter',
      newsletterPh: 'Enter Email Address',
      footerTagline: 'Warm, professional care for every pet in Tashkent. We\'re dedicated to keeping your pets healthy and happy.',
      company: 'Company',
      vetServices: 'Veterinary Services',
      copyright: 'Copyright © 2025 MyVet.uz. All Rights Reserved',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy'
    },
    UZ: {
      services: 'Xizmatlar',
      about: 'Biz haqimizda',
      team: 'Jamoa',
      contact: 'Aloqa',
      book: 'Qabulga yozilish',
      heroBadge: 'Toshkentning eng ishonchli veterinariya klinikasi',
      heroTitle: 'Ishonchli veterinariya xizmati —',
      heroTitleEmph: 'to‘g‘ri yondashuv bilan.',
      heroSub: 'Itlar, mushuklar va barcha sevimli hayvonlar uchun iliq, professional veterinariya yordami. Shoshmasdan, rasmiyatchiliksiz — faqat mehr va tajriba.',
      viewServices: 'Barcha xizmatlar',
      rating: 'Mijozlar reytingi',
      aboutLabel: 'Biz haqimizda',
      aboutTitleEmph: 'Ishonchli va mehrli',
      aboutTitleRest: ' veterinariya yordami.',
      aboutP1: 'MyVet bitta oddiy e\'tiqodga asoslangan: har bir hayvon haqiqiy g\'amxo\'rlikka loyiq va har bir egasi xotirjamlikka loyiq. Shoshmasdan. Rasmiyatchiliksiz. Shunchaki uy hayvoningizning farovonligiga samimiy e\'tibor.',
      aboutP2: 'Toshkentda joylashgan holda, biz O\'zbekiston bo\'ylab oilalarga sertifikatlangan mutaxassislar, zamonaviy uskunalar va uy hayvoningizni xavfsiz his qiladigan iliq muhit bilan xizmat ko\'rsatib kelmoqdamiz.',
      vision: 'Bizning qarashimiz',
      mission: 'Bizning vazifamiz',
      missionP: 'Bizning vazifamiz shaxsiylashtirilgan xizmatlar va ilg\'or davolash usullari orqali ajoyib veterinariya yordamini ko\'rsatishdir.',
      servicesLabel: 'Xizmatlar',
      servicesTitle: 'Bizning',
      servicesTitleEmph: 'Veterinariya',
      servicesTitleRest: ' xizmatlarimiz',
      teamLabel: 'Jamoa a\'zolari',
      teamTitle: 'Bizning',
      teamTitleEmph: 'Ekspert',
      teamTitleRest: ' veterinar mutaxassislarimiz bilan tanishing',
      benefitsLabel: 'Afzalliklar',
      benefitsTitle: 'Nima uchun hayvon egalari',
      benefitsTitleEmph: 'bizga ishonishadi',
      benefitsP: 'Klinikamizda biz ko\'p yillik veterinariya tajribasini samimiy hamdardlik bilan birlashtirib, davolanishdan tashqari g\'amxo\'rlikni ta\'minlaymiz.',
      benefit1Title: 'Sertifikatlangan veterinar vrachlar',
      benefit1Desc: 'Bizning yuqori malakali veterinar vrachlar jamoasi ko\'p yillik amaliy tajribaga ega.',
      benefit2Title: '24/7 favqulodda yordam',
      benefit2Desc: 'Kechki jarohat bo\'ladimi yoki to\'satdan kasallikmi, biz tayyormiz.',
      benefit3Title: 'Zamonaviy sharoitlar',
      benefit3Desc: 'Biz eng so\'nggi tibbiy texnologiyalarni ilg\'or diagnostika vositalari bilan birlashtiramiz.',
      faqLabel: 'Tashrif buyurish',
      faqTitle: 'Ko\'p beriladigan',
      faqTitleEmph: 'savollar',
      helpTitle: 'Biz sizga uy hayvonlarini parvarish qilish bo\'yicha barcha masalalarda yordam berishga tayyormiz.',
      helpSub: 'Bizning jamoamiz sizning mo\'ynali do\'stingiz uchun eng yaxshi maslahatlar bilan tezda javob beradi.',
      contactUs: 'Biz bilan bog\'laning',
      emergencyLabel: 'Zudlik bilan yordam kerakmi?',
      formTitle: 'Qabulga yozilish',
      formName: 'Ismingiz',
      formNamePh: 'To\'liq ism',
      formPhone: 'Telefon',
      formService: 'Xizmat',
      formServicePh: 'Xizmatni tanlang',
      formMsg: 'Xabar',
      formMsgPh: 'Uy hayvoningiz haqida gapirib bering...',
      formSubmit: 'So\'rov yuborish 🐾',
      newsletterTitle: 'Yangiliklarga obuna bo\'ling',
      newsletterPh: 'Elektron pochta manzilini kiriting',
      footerTagline: 'Toshkentdagi har bir uy hayvoni uchun iliq, professional g\'amxo\'rlik. Biz sizning uy hayvonlaringizni sog\'lom va baxtli saqlashga intilamiz.',
      company: 'Kompaniya',
      vetServices: 'Veterinariya xizmatlari',
      copyright: 'Copyright © 2025 MyVet.uz. Barcha huquqlar himoyalangan',
      terms: 'Foydalanish shartlari',
      privacy: 'Maxfiylik siyosati'
    },
    RU: {
      services: 'Услуги',
      about: 'О нас',
      team: 'Команда',
      contact: 'Контакты',
      book: 'Записаться на прием',
      heroBadge: 'Самая надежная ветклиника Ташкента',
      heroTitle: 'Надёжная ветеринарная помощь —',
      heroTitleEmph: 'как должно быть.',
      heroSub: 'Теплая, профессиональная ветеринарная помощь для собак, кошек и всех любимых питомцев. Без спешки, без формальностей — только любовь и опыт.',
      viewServices: 'Все услуги',
      rating: 'Рейтинг клиентов',
      aboutLabel: 'О нас',
      aboutTitleEmph: 'Заботливая',
      aboutTitleRest: ' ветеринарная помощь, которой можно доверять.',
      aboutP1: 'MyVet был построен на одном простом убеждении: каждое животное заслуживает настоящей заботы, а каждый владелец — душевного спокойствия. Без спешки. Без формальностей. Просто искреннее внимание к благополучию вашего питомза.',
      aboutP2: 'Находясь в Ташкенте, мы обслуживаем семьи по всему Узбекистану с сертифицированными специалистами, современным оборудованием и теплой атмосферой, в которой ваш питомец чувствует себя в безопасности.',
      vision: 'Наше видение',
      mission: 'Наша миссия',
      missionP: 'Наша миссия — предоставлять исключительную ветеринарную помощь посредством персонализированных услуг и передовых методов лечения.',
      servicesLabel: 'Услуги',
      servicesTitle: 'Наши',
      servicesTitleEmph: 'Ветеринарные',
      servicesTitleRest: ' услуги',
      teamLabel: 'Члены команды',
      teamTitle: 'Познакомьтесь с нашими',
      teamTitleEmph: 'Экспертными',
      teamTitleRest: ' ветеринарами',
      benefitsLabel: 'Преимущества',
      benefitsTitle: 'Почему владельцы животных',
      benefitsTitleEmph: 'доверяют нам',
      benefitsP: 'В нашей клинике мы сочетаем многолетний ветеринарный опыт с искренним состраданием, чтобы обеспечить уход, выходящий за рамки лечения.',
      benefit1Title: 'Сертифицированные ветеринары',
      benefit1Desc: 'Наша команда высококвалифицированных ветеринаров обладает многолетним практическим опытом.',
      benefit2Title: 'Круглосуточная экстренная поддержка',
      benefit2Desc: 'Будь то ночная травма или внезапная болезнь, мы готовы помочь.',
      benefit3Title: 'Современное оборудование',
      benefit3Desc: 'Мы сочетаем новейшие медицинские технологии с передовыми диагностическими инструментами.',
      faqLabel: 'Записаться',
      faqTitle: 'Часто задаваемые',
      faqTitleEmph: 'вопросы',
      helpTitle: 'Мы здесь, чтобы помочь со всеми вашими заботами о питомцах.',
      helpSub: 'Наша команда быстро ответит и даст лучший совет для вашего пушистого друга.',
      contactUs: 'Связаться с нами',
      emergencyLabel: 'Нужна срочная помощь?',
      formTitle: 'Записаться на прием',
      formName: 'Ваше имя',
      formNamePh: 'Полное имя',
      formPhone: 'Телефон',
      formService: 'Услуга',
      formServicePh: 'Выберите услугу',
      formMsg: 'Сообщение',
      formMsgPh: 'Расскажите нам о вашем питомце...',
      formSubmit: 'Отправить запрос 🐾',
      newsletterTitle: 'Подпишитесь на рассылку',
      newsletterPh: 'Введите адрес электронной почты',
      footerTagline: 'Теплая, профессиональная забота о каждом питомце в Ташкенте. Мы стремимся к тому, чтобы ваши питомцы были здоровы и счастливы.',
      company: 'Компания',
      vetServices: 'Ветеринарные услуги',
      copyright: 'Copyright © 2025 MyVet.uz. Все права защищены',
      terms: 'Условия и положения',
      privacy: 'Политика конфиденциальности'
    }
  };

  const t = translations[lang];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Decorative Paw Prints Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-10" aria-hidden="true">
        <PawPrint className="absolute top-20 left-10 w-16 h-16 text-brand-primary rotate-12" />
        <PawPrint className="absolute top-1/3 right-10 w-24 h-24 text-brand-primary -rotate-12" />
        <PawPrint className="absolute bottom-1/4 left-1/4 w-20 h-20 text-brand-primary rotate-45" />
        <PawPrint className="absolute top-2/3 left-10 w-16 h-16 text-brand-primary -rotate-12 opacity-50" />
        <PawPrint className="absolute bottom-10 right-1/4 w-24 h-24 text-brand-primary rotate-12 opacity-50" />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-24 py-4 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.a 
            href="#" 
            className="flex items-center gap-2 text-2xl font-bold tracking-tight text-brand-text"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-brand-primary">
              <PawPrint className="w-8 h-8 fill-brand-primary" />
            </span>
            <span>MyVet<span className="font-medium text-brand-text-muted">.uz</span></span>
          </motion.a>
          
          <ul className="hidden lg:flex items-center gap-10">
            {['Services', 'About', 'Team', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-lg font-medium text-brand-text hover:text-brand-primary transition-colors">
                  {t[item.toLowerCase() as keyof typeof t]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 bg-white/50 rounded-full p-1 shadow-sm border border-brand-border">
              {(['EN', 'UZ', 'RU'] as const).map((l) => (
                <button 
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-sm font-semibold px-3 py-1.5 rounded-full transition-colors ${lang === l ? 'bg-brand-primary text-white' : 'text-brand-text-muted hover:bg-brand-primary-light'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <motion.a 
              href="#contact" 
              className="hidden md:flex items-center gap-2 bg-brand-primary-light text-brand-primary font-semibold text-lg px-6 py-3 rounded-full hover:bg-brand-primary hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="w-5 h-5" strokeWidth={1.5} />
              <span>{t.book}</span>
            </motion.a>
            
            <button className="lg:hidden text-brand-text" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-6 text-2xl font-bold">
              {['Services', 'About', 'Team', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="text-brand-text hover:text-brand-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t[item.toLowerCase() as keyof typeof t]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative z-10 pt-32 pb-32 px-6 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl relative"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-8 border border-brand-border"
            >
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
              <span className="text-sm font-medium text-brand-text-muted">{t.heroBadge}</span>
            </motion.div>
            
            <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-8">
              {t.heroTitle} <br />
              <span className="relative inline-block mt-2">
                <span className="font-serif italic text-brand-primary text-6xl lg:text-8xl">{t.heroTitleEmph}</span>
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-brand-primary opacity-60" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                  <path d="M2 9.5C50 -2.5 150 -2.5 198 9.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round"></path>
                </svg>
              </span>
            </h1>
            
            <p className="text-xl text-brand-text-muted leading-relaxed mb-10 max-w-lg">
              {t.heroSub}
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <motion.a 
                href="#services" 
                className="bg-brand-primary text-white font-semibold text-lg px-8 py-4 rounded-full shadow-[0_8px_20px_rgba(75,127,231,0.3)] hover:-translate-y-1 transition-transform flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LayoutGrid className="w-5 h-5" strokeWidth={1.5} />
                <span>{t.viewServices}</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="absolute w-[500px] h-[500px] bg-brand-card-tint rounded-full mix-blend-multiply filter blur-3xl opacity-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative w-full max-w-[550px] aspect-[4/5] bg-brand-neutral rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80" 
                alt="Veterinarian with dog" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-24 px-6 lg:px-24 relative z-10 overflow-hidden">
        <PawPath className="top-10 -left-10" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, rotate: -5 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="absolute w-[110%] aspect-square rounded-full border-2 border-dashed border-brand-primary/30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]"></div>
            
            <div className="relative w-4/5 aspect-square rounded-full bg-brand-neutral overflow-hidden border-[12px] border-white shadow-xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1628009368231-7bb7cbcb8122?auto=format&fit=crop&q=80" 
                alt="Vet examining dog" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <motion.button 
              className="absolute bottom-10 right-10 z-20 bg-brand-primary text-white w-24 h-24 rounded-full flex items-center justify-center flex-col shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Play className="w-6 h-6 fill-current mb-1 ml-1" />
              <span className="text-xs uppercase tracking-widest font-semibold">Video</span>
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex bg-brand-primary-light text-brand-primary text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              {t.aboutLabel}
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight leading-tight mb-6 text-brand-text">
              <span className="font-serif italic text-brand-primary text-5xl lg:text-6xl underline decoration-2 underline-offset-8">{t.aboutTitleEmph}</span>{t.aboutTitleRest}
            </h2>
            
            <p className="text-lg text-brand-text-muted leading-relaxed mb-6">
              {t.aboutP1}
            </p>
            <p className="text-lg text-brand-text-muted leading-relaxed mb-10">
              {t.aboutP2}
            </p>

            <motion.div 
              className="frosted-glass rounded-2xl p-6 flex gap-6 items-center"
              whileHover={{ scale: 1.02 }}
            >
              <div className="bg-brand-dark text-white text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-l-lg rotate-180" style={{ writingMode: 'vertical-rl' }}>
                {t.vision}
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight mb-2 text-brand-text">{t.mission}</h3>
                <p className="text-lg text-brand-text-muted leading-relaxed">
                  {t.missionP}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-brand-surface py-24 px-6 lg:px-24 relative overflow-hidden">
        <PawPath className="bottom-10 -right-10" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.div 
              {...fadeInUp}
              className="inline-flex bg-brand-primary-light text-brand-primary text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6"
            >
              {t.servicesLabel}
            </motion.div>
            <motion.h2 
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-semibold tracking-tight text-brand-text"
            >
              {t.servicesTitle} <span className="font-serif italic text-brand-primary underline decoration-2 underline-offset-8">{t.servicesTitleEmph}</span>{t.servicesTitleRest}
            </motion.h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]"
          >
            {/* Bento Card 1: Tall Featured (Consultation) */}
            <motion.div 
              variants={fadeInUp}
              className="md:row-span-2 frosted-glass inner-shadow-button rounded-[40px] p-8 group relative overflow-hidden flex flex-col border border-white/40"
              whileHover={{ y: -5 }}
            >
              {/* Decorative Paws */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.3] pointer-events-none group-hover:opacity-[0.4] transition-opacity">
                <PawPrint className="w-64 h-64 rotate-12 text-brand-primary/20" />
              </div>
              <div className="absolute bottom-10 left-10 opacity-[0.3] pointer-events-none">
                <PawPrint className="w-12 h-12 -rotate-12 text-brand-primary/20" />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 bg-brand-primary text-white rounded-2xl flex items-center justify-center shadow-xl mb-8 shrink-0">
                  <HeartPulse className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4 text-brand-text">Pet Consultation</h3>
                <p className="text-lg text-brand-text-muted leading-relaxed">
                  Modern treatment methods and professional care for your pet's health. Each appointment takes exactly as much time as your pet needs.
                </p>
                <div className="mt-auto pt-6">
                  <div className="inline-flex items-center gap-2 text-brand-primary font-bold group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bento Card 2: Diagnostics (Standard) */}
            <motion.div 
              variants={fadeInUp}
              className="frosted-glass inner-shadow-button rounded-[40px] p-8 group relative overflow-hidden flex flex-col border border-white/40"
              whileHover={{ y: -5 }}
            >
              {/* Decorative Paws */}
              <div className="absolute -bottom-6 -right-6 opacity-[0.3] pointer-events-none group-hover:scale-110 transition-transform">
                <PawPrint className="w-32 h-32 rotate-45 text-brand-primary/20" />
              </div>

              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="w-12 h-12 bg-brand-dark text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <Microscope className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3 text-brand-text relative z-10">Diagnostics</h3>
              <p className="text-brand-text-muted leading-relaxed relative z-10">
                Full monitoring of the pet's condition with advanced imaging and lab tests.
              </p>
            </motion.div>

            {/* Bento Card 3: Grooming (Standard) */}
            <motion.div 
              variants={fadeInUp}
              className="frosted-glass inner-shadow-button rounded-[40px] p-8 group relative overflow-hidden flex flex-col border border-white/40"
              whileHover={{ y: -5 }}
            >
              {/* Decorative Paws */}
              <div className="absolute -top-6 -left-6 opacity-[0.3] pointer-events-none group-hover:scale-110 transition-transform">
                <PawPrint className="w-32 h-32 -rotate-12 text-brand-primary/20" />
              </div>

              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-brand-primary text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <Scissors className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3 text-brand-text">Grooming</h3>
              <p className="text-brand-text-muted leading-relaxed">
                Professional grooming, dental care, and coat treatments for a happy pet.
              </p>
            </motion.div>

            {/* Bento Card 4: Vaccines (Wide) */}
            <motion.div 
              variants={fadeInUp}
              className="md:col-span-2 frosted-glass inner-shadow-button rounded-[40px] p-8 group relative overflow-hidden flex flex-col md:flex-row items-center gap-8 border border-white/40"
              whileHover={{ y: -5 }}
            >
              {/* Decorative Paws */}
              <div className="absolute top-0 right-1/4 opacity-[0.3] pointer-events-none">
                <PawPrint className="w-48 h-48 rotate-12 text-brand-primary/20" />
              </div>
              <div className="absolute bottom-0 left-1/3 opacity-[0.3] pointer-events-none">
                <PawPrint className="w-32 h-32 -rotate-45 text-brand-primary/20" />
              </div>

              <div className="w-20 h-20 bg-brand-accent-red text-white rounded-3xl flex items-center justify-center shadow-xl shrink-0 relative z-10">
                <Syringe className="w-10 h-10" />
              </div>
              <div className="flex-grow relative z-10">
                <h3 className="text-2xl font-bold tracking-tight mb-3 text-brand-text">Prevention & Vaccines</h3>
                <p className="text-lg text-brand-text-muted leading-relaxed max-w-lg">
                  Regular check-ups, vaccinations, and parasite control to keep your pet healthy and active throughout their life.
                </p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="mt-12 flex justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <a href="#contact" className="bg-brand-primary-light text-brand-primary font-semibold text-lg px-8 py-3 rounded-full hover:bg-brand-primary hover:text-white transition-colors">
              {t.viewServices}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-white py-24 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex bg-brand-primary-light text-brand-primary text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              {t.teamLabel}
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-brand-text">
              {t.teamTitle} <span className="font-serif italic text-brand-primary underline decoration-2 underline-offset-8">{t.teamTitleEmph}</span>{t.teamTitleRest}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {[
              { name: 'Dr. Alisher Karimov', role: 'Lead Veterinarian', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80' },
              { name: 'Dr. Malika Yusupova', role: 'Surgeon', img: 'https://images.unsplash.com/photo-1594824436951-7f12bc57a518?auto=format&fit=crop&q=80' },
              { name: 'Dr. Bobur Tashmatov', role: 'Diagnostics', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80' },
              { name: 'Dr. Nargiza Sotvoldiyeva', role: 'Emergency Care', img: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80' }
            ].map((member, idx) => (
              <motion.div 
                key={idx}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-brand-card-tint pt-4 px-2 shadow-md group-hover:-translate-y-2 transition-transform">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top rounded-t-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-1 text-brand-text">{member.name}</h3>
                <p className="text-lg text-brand-text-muted font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="bg-brand-surface py-24 px-6 lg:px-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex bg-brand-primary-light text-brand-primary text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              {t.benefitsLabel}
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-6 text-brand-text">
              {t.benefitsTitle} <span className="font-serif italic text-brand-primary underline decoration-2 underline-offset-8">{t.benefitsTitleEmph}</span>
            </h2>
            <p className="text-lg text-brand-text-muted mb-10">
              {t.benefitsP}
            </p>

            <div className="space-y-8">
              {[
                { id: '01', title: t.benefit1Title, desc: t.benefit1Desc },
                { id: '02', title: t.benefit2Title, desc: t.benefit2Desc },
                { id: '03', title: t.benefit3Title, desc: t.benefit3Desc }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  className="flex gap-5"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="w-12 h-12 shrink-0 bg-brand-accent-red text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">{item.id}</div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-brand-text mb-2">{item.title}</h3>
                    <p className="text-lg text-brand-text-muted">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="relative flex justify-center items-center min-h-[500px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute w-[80%] aspect-square rounded-full border-[20px] border-brand-primary-light top-0 right-0"></div>
            
            <div className="relative w-[70%] aspect-[4/5] rounded-[40px] overflow-hidden border-[10px] border-white shadow-xl z-10 -ml-20 mt-10 bg-brand-neutral">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80" 
                alt="Vet examining dog" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <motion.div 
              className="absolute bottom-10 right-0 w-[55%] aspect-square rounded-full overflow-hidden border-[10px] border-white shadow-xl z-20 bg-brand-neutral"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80" 
                alt="Happy dog" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-24 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex bg-brand-primary-light text-brand-primary text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              {t.faqLabel}
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-brand-text">
              {t.faqTitle} <span className="font-serif italic text-brand-primary underline decoration-2 underline-offset-8">{t.faqTitleEmph}</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12">
            <div className="space-y-6">
              <motion.div 
                className="bg-brand-surface p-10 rounded-[32px] text-center border border-brand-border"
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-brand-primary-light text-brand-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircleQuestion className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4 text-brand-text">{t.helpTitle}</h3>
                <p className="text-lg text-brand-text-muted mb-8">{t.helpSub}</p>
                <a href="tel:+998710000000" className="inline-flex items-center gap-2 bg-brand-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-primary-hover transition-colors">
                  {t.contactUs} <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>

              <motion.div 
                className="bg-brand-dark text-white p-6 rounded-[32px] flex items-center gap-4 relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute -right-4 -bottom-4 opacity-20 text-brand-primary">
                  <PawPrint className="w-32 h-32" />
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <div className="text-sm font-medium text-white/70 uppercase tracking-wider mb-1">{t.emergencyLabel}</div>
                  <div className="text-xl font-bold">+998 71 234 56 78</div>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="frosted-glass rounded-[32px] p-8 lg:p-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold tracking-tight mb-8 text-brand-text">{t.formTitle}</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-brand-text uppercase tracking-widest mb-2">{t.formName}</label>
                    <input type="text" className="w-full bg-brand-surface border-transparent focus:border-brand-primary focus:bg-white rounded-xl px-4 py-3 text-lg outline-none transition-all" placeholder={t.formNamePh} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-text uppercase tracking-widest mb-2">{t.formPhone}</label>
                    <input type="tel" className="w-full bg-brand-surface border-transparent focus:border-brand-primary focus:bg-white rounded-xl px-4 py-3 text-lg outline-none transition-all" placeholder="+998 ..." />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-text uppercase tracking-widest mb-2">{t.formService}</label>
                  <select className="w-full bg-brand-surface border-transparent focus:border-brand-primary focus:bg-white rounded-xl px-4 py-3 text-lg outline-none transition-all appearance-none text-brand-text">
                    <option value="">{t.formServicePh}</option>
                    <option>Therapy & Treatment</option>
                    <option>Spaying & Neutering</option>
                    <option>Diagnostics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-text uppercase tracking-widest mb-2">{t.formMsg}</label>
                  <textarea className="w-full bg-brand-surface border-transparent focus:border-brand-primary focus:bg-white rounded-xl px-4 py-3 text-lg outline-none transition-all min-h-[120px] resize-none" placeholder={t.formMsgPh}></textarea>
                </div>
                <motion.button 
                  type="button" 
                  className="w-full bg-brand-primary text-white font-bold text-lg py-4 rounded-xl shadow-[0_4px_14px_rgba(75,127,231,0.4)]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t.formSubmit}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-brand-soft-accent py-16 px-6 lg:px-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-10">
          <PawPrint className="w-64 h-64 -rotate-12" />
        </div>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-brand-dark">{t.newsletterTitle}</h2>
          <div className="w-full max-w-md relative">
            <input type="email" placeholder={t.newsletterPh} className="w-full bg-white rounded-full py-4 pl-6 pr-16 text-lg outline-none shadow-sm focus:ring-4 ring-white/50 text-brand-text" />
            <motion.button 
              className="absolute right-2 top-2 bottom-2 bg-brand-primary-dark text-white w-12 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-white pt-20 pb-8 px-6 lg:px-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-12 mb-16 relative z-10">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white mb-6">
                <span className="text-brand-primary">
                  <PawPrint className="w-8 h-8 fill-brand-primary" />
                </span>
                <span>MyVet<span className="font-medium text-white/50">.uz</span></span>
              </div>
              <p className="text-lg text-white/70 mb-8 max-w-xs">
                {t.footerTagline}
              </p>
              <div className="flex gap-3 text-white/60">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <motion.a 
                    key={i}
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors"
                    whileHover={{ y: -3 }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold tracking-tight mb-6">{t.company}</h4>
              <ul className="space-y-4 text-lg text-white/70">
                {['About Us', 'Contact Us', 'Our Team', 'Specialities'].map((link) => (
                  <li key={link}><a href="#" className="hover:text-brand-primary transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold tracking-tight mb-6">{t.vetServices}</h4>
              <ul className="space-y-4 text-lg text-white/70">
                {['Pet Health Checkups', 'Vaccinations', 'Surgery', 'Emergency Care'].map((link) => (
                  <li key={link}><a href="#" className="hover:text-brand-primary transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400" 
                alt="Dogs" 
                className="absolute bottom-0 right-0 w-64 h-auto object-cover rounded-t-3xl opacity-20 lg:opacity-80"
                style={{ maskImage: 'linear-gradient(to top, black 50%, transparent 100%)' }}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50 relative z-10">
            <p>{t.copyright}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">{t.terms}</a>
              <a href="#" className="hover:text-white transition-colors">{t.privacy}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
