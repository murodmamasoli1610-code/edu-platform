/**
 * EDU PLATFORM — markaziy sozlamalar fayli.
 * Barcha matnlar, Google Form havolasi, statistika (namuna qiymatlar)
 * va aloqa ma’lumotlari shu yerda osongina o‘zgartiriladi.
 */

export const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSemrci0a7F8QAORKwHpuu6wTprsS5eQJ96VK9oknoxJ8qxzAQ/viewform';

export interface NavItem {
  label: string;
  to: string;
  sectionId?: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface PillarItem {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: 'Award' | 'Cpu' | 'Layers' | 'Users';
}

export interface ContactPlaceholder {
  id: string;
  label: string;
  value: string;
  note: string;
  icon: 'Phone' | 'Mail' | 'MapPin';
}

export interface SocialPlaceholder {
  id: string;
  name: string;
  handle: string;
  href: string;
  isConfigured: boolean;
}

export const PLATFORM_CONFIG = {
  brandName: 'EDU PLATFORM',
  shortDescription:
    'Zamonaviy texnologiyalar va raqamli kasblarni amaliy yondashuv asosida o‘rgatuvchi ta’lim platformasi.',
  hero: {
    title: 'Kelajagingizni bilim bilan yarating!',
    description:
      'Zamonaviy kasblar, texnologiyalar va yangi imkoniyatlarni biz bilan o‘rganing.',
    primaryCta: 'Kurslarni ko‘rish',
    secondaryCta: 'Ariza topshirish',
    image: '/src/assets/images/hero_edu_platform_1797770922728.jpg',
    imageAlt:
      'Zamonaviy texnologiya ta’limini ifodalovchi shisha panellar va geometrik konstruksiya',
    highlights: [
      'Amaliy loyihalar',
      '5 ta asosiy yo‘nalish',
      'Google Forms orqali tezkor ariza',
    ],
  },
  navItems: [
    { label: 'Bosh sahifa', to: '/' },
    { label: 'Kurslar', to: '/kurslar' },
    { label: 'Biz haqimizda', to: '/#biz-haqimizda', sectionId: 'biz-haqimizda' },
    { label: 'Bog‘lanish', to: '/#boglanish', sectionId: 'boglanish' },
  ] as NavItem[],
  about: {
    heading: 'Biz haqimizda',
    text: 'Bizning maqsadimiz — yosh avlodga zamonaviy texnologiyalar, innovatsiyalar va raqamli bilimlarni o‘rgatish orqali kelajak kasblariga tayyorlash.',
    pillars: [
      {
        id: 'quality',
        index: '01',
        title: 'Sifatli ta’lim',
        description:
          'Har bir kurs mantiqiy ketma-ketlikda, tushunarli dastur va tizimli nazorat asosida tuzilgan.',
        icon: 'Award',
      },
      {
        id: 'tech',
        index: '02',
        title: 'Zamonaviy texnologiyalar',
        description:
          'Darslarda hozirgi kunda talab yuqori bo‘lgan dasturlash tillari, AI vositalari va texnik qurilmalardan foydalaniladi.',
        icon: 'Cpu',
      },
      {
        id: 'practice',
        index: '03',
        title: 'Amaliy o‘qitish',
        description:
          'Nazariy bilimlar real topshiriqlar, kichik loyihalar va mustaqil ishlar orqali mustahkamlanadi.',
        icon: 'Layers',
      },
      {
        id: 'mentors',
        index: '04',
        title: 'Tajribali ustozlar',
        description:
          'O‘quvchilar savollariga aniq javob beradigan va amaliy yo‘l-yo‘riq ko‘rsatadigan mutaxassislar.',
        icon: 'Users',
      },
    ] as PillarItem[],
  },
  statistics: {
    heading: 'Platforma ko‘rsatkichlari',
    subtitle: 'Asosiy raqamlar bir joyda sozlanadi va yangilanadi.',
    isSampleData: true,
    sampleNotice:
      'Namuna ko‘rsatkichlar — haqiqiy ma’lumotlar kiritilgach yangilanadi.',
    items: [
      {
        id: 'students',
        label: 'O‘quvchilar',
        value: 320,
        suffix: '+',
        description: 'Namuna qiymat',
      },
      {
        id: 'courses',
        label: 'O‘quv kurslari',
        value: 5,
        suffix: '',
        description: 'Faol yo‘nalishlar',
      },
      {
        id: 'instructors',
        label: 'Tajribali ustozlar',
        value: 12,
        suffix: '+',
        description: 'Namuna qiymat',
      },
      {
        id: 'projects',
        label: 'Loyihalar',
        value: 45,
        suffix: '+',
        description: 'Namuna qiymat',
      },
    ] as StatItem[],
  },
  applicationCta: {
    heading: 'O‘qishga yozilishga tayyormisiz?',
    description:
      'O‘zingizga mos yo‘nalishni tanlang va rasmiy Google Forms anketasi orqali arizangizni yuboring. Ariza yangi oynada ochiladi.',
    buttonLabel: 'Ariza topshirish',
    note: 'Arizalar bevosita Google Forms orqali qabul qilinadi.',
  },
  contact: {
    heading: 'Bog‘lanish',
    description:
      'Quyidagi maydonlar haqiqiy aloqa ma’lumotlari kiritilishi uchun mo‘ljallangan. Hozircha ariza topshirish uchun Google Forms havolasidan foydalaning.',
    items: [
      {
        id: 'phone',
        label: 'Telefon raqam',
        value: '[Telefon raqami kiritiladi]',
        note: 'Sozlama: src/data/platformConfig.ts',
        icon: 'Phone',
      },
      {
        id: 'email',
        label: 'Elektron pochta',
        value: '[Elektron pochta kiritiladi]',
        note: 'Sozlama: src/data/platformConfig.ts',
        icon: 'Mail',
      },
      {
        id: 'location',
        label: 'Manzil',
        value: '[Shahar va manzil kiritiladi]',
        note: 'Sozlama: src/data/platformConfig.ts',
        icon: 'MapPin',
      },
    ] as ContactPlaceholder[],
    socials: [
      {
        id: 'telegram',
        name: 'Telegram',
        handle: '[@kanal_manzili]',
        href: '#boglanish',
        isConfigured: false,
      },
      {
        id: 'instagram',
        name: 'Instagram',
        handle: '[@sahifa_manzili]',
        href: '#boglanish',
        isConfigured: false,
      },
      {
        id: 'youtube',
        name: 'YouTube',
        handle: '[@youtube_kanali]',
        href: '#boglanish',
        isConfigured: false,
      },
    ] as SocialPlaceholder[],
  },
  copyrightYear: new Date().getFullYear(),
};
