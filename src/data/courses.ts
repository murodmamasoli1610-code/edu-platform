/**
 * Kurslar katalogi va har bir kursning batafsil ma’lumotlari.
 * Yangi kurs qo‘shish yoki mavjudini tahrirlash uchun shu fayldan foydalaning.
 */

export type CourseCategory =
  | 'Barchasi'
  | 'Texnika va AI'
  | 'Dasturlash'
  | 'Asosiy ko‘nikmalar';

export type CourseIconName =
  | 'Bot'
  | 'BrainCircuit'
  | 'Code2'
  | 'Globe'
  | 'Monitor';

export interface CourseModule {
  title: string;
  summary: string;
}

export interface Course {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  category: Exclude<CourseCategory, 'Barchasi'>;
  level: string;
  format: string;
  icon: CourseIconName;
  image: string;
  imageAlt: string;
  objectives: string[];
  curriculum: CourseModule[];
  benefits: string[];
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'Barchasi',
  'Texnika va AI',
  'Dasturlash',
  'Asosiy ko‘nikmalar',
];

export const COURSES: Course[] = [
  {
    id: 'robototexnika',
    slug: 'robototexnika',
    index: '01',
    title: 'Robototexnika',
    shortDescription:
      'Zamonaviy robotlar, elektronika va Arduino bilan ishlashni o‘rganing.',
    detailedDescription:
      'Robototexnika kursi o‘quvchilarga elektronika asoslari, sensorlar, motorlar va Arduino mikrokontrolleri yordamida ishlaydigan mexanizmlarni loyihalash hamda dasturlashni o‘rgatadi. Darslar bosqichma-bosqich oddiy sxemalardan real harakatlanuvchi prototiplargacha olib boradi.',
    category: 'Texnika va AI',
    level: 'Boshlang‘ich va o‘rta',
    format: 'Amaliy mashg‘ulotlar',
    icon: 'Bot',
    image: '/src/assets/images/course_robotics_1797770923887.jpg',
    imageAlt: 'Arduino mikrokontrolleri, servo motor va alyuminiy robot qo‘l qismi',
    objectives: [
      'Elektr zanjirlari va asosiy elektron komponentlarni xavfsiz yig‘ishni o‘zlashtirish.',
      'Arduino platasini kompyuterga ulash va C++ asosida boshqarish dasturlarini yozish.',
      'Turli datchiklar (masofa, yorug‘lik, harorat) ma’lumotlarini o‘qish va qayta ishlash.',
      'Mustaqil ravishda kichik avtomatlashtirilgan robot prototipini yaratish.',
    ],
    curriculum: [
      {
        title: 'Elektronika va xavfsizlik asoslari',
        summary: 'Rezistor, svetodiod, breadboard va o‘lchov asboblari bilan tanishuv.',
      },
      {
        title: 'Arduino muhiti va birinchi dastur',
        summary: 'Kirish-chiqish pinlari, raqamli va analog signallarni boshqarish.',
      },
      {
        title: 'Sensorlar va ijrochi qurilmalar',
        summary: 'Ultratovush datchigi, servo motor va DC motor drayverlari bilan ishlash.',
      },
      {
        title: 'Yakuniy amaliy loyiha',
        summary: 'To‘siqlarni aylanib o‘tuvchi yoki avtomatik boshqariladigan model yig‘ish.',
      },
    ],
    benefits: [
      'Mantiqiy va muhandislik fikrlash ko‘nikmalari shakllanadi.',
      'Dasturlash va real texnik qurilmalarni birlashtirish tajribasi.',
      'Jamoaviy ishlash va texnik muammolarni tahlil qilish amaliyoti.',
      'Portfolio uchun tayyorlangan shaxsiy robototexnika prototipi.',
    ],
  },
  {
    id: 'suniy-intellekt',
    slug: 'suniy-intellekt',
    index: '02',
    title: 'Sun’iy intellekt',
    shortDescription:
      'AI texnologiyalari, zamonaviy sun’iy intellekt vositalari va ularning imkoniyatlarini o‘rganing.',
    detailedDescription:
      'Ushbu kurs zamonaviy sun’iy intellekt tushunchalari, neyron tarmoqlar mantiqi va kundalik o‘qish hamda kasbiy vazifalarda AI vositalaridan samarali foydalanish usullarini tizimli ravishda ochib beradi.',
    category: 'Texnika va AI',
    level: 'Boshlang‘ich',
    format: 'Amaliy va nazariy',
    icon: 'BrainCircuit',
    image: '/src/assets/images/course_ai_1797770923007.jpg',
    imageAlt: 'Sun’iy intellekt tarmoq tuzilishini ifodalovchi geometrik model',
    objectives: [
      'Sun’iy intellekt, mashinaviy o‘rganish va generativ modellar farqini tushunish.',
      'Matn, tahlil va g‘oya ishlab chiqish uchun aniq so‘rovlar (promptlar) tuzishni o‘rganish.',
      'O‘qish va ish jarayonlarini AI vositalari yordamida tezlashtirish ko‘nikmasini egallash.',
      'Ma’lumotlar xavfsizligi va AI dan mas’uliyatli foydalanish qoidalarini bilish.',
    ],
    curriculum: [
      {
        title: 'Sun’iy intellekt asoslari',
        summary: 'Zamonaviy AI tizimlari qanday ishlashi va qo‘llanilish sohalari.',
      },
      {
        title: 'Samarali so‘rov tuzish (Prompting)',
        summary: 'Aniq kontekst, cheklov va format berish orqali sifatli natija olish.',
      },
      {
        title: 'Ta’lim va ijodiy vositalar',
        summary: 'Hujjatlar bilan ishlash, taqdimot va tadqiqotlarni soddalashtirish.',
      },
      {
        title: 'Etika va amaliy topshiriqlar',
        summary: 'AI natijalarini tekshirish va real vazifalarga tatbiq etish.',
      },
    ],
    benefits: [
      'Yangi texnologiyalarga tez moslashish va raqobatbardosh ko‘nikma.',
      'Kundalik va o‘quv vazifalarini aniqroq hamda tezroq bajarish.',
      'Tanqidiy fikrlash va axborotni tekshirish odatini rivojlantirish.',
      'Kelajakdagi texnologik kasblar uchun mustahkam tayanch.',
    ],
  },
  {
    id: 'dasturlash',
    slug: 'dasturlash',
    index: '03',
    title: 'Dasturlash',
    shortDescription:
      'Dasturlash asoslari va zamonaviy dasturlash tillarini o‘rganing.',
    detailedDescription:
      'Dasturlash kursi algoritmik fikrlashni noldan shakllantirishga qaratilgan. O‘quvchilar o‘zgaruvchilar, shart operatorlari, sikllar, funksiyalar va ma’lumotlar tuzilmalarini tushunib, amaliy masalalarni kod orqali hal qilishni o‘rganadilar.',
    category: 'Dasturlash',
    level: 'Boshlang‘ich',
    format: 'Bosqichma-bosqich amaliyot',
    icon: 'Code2',
    image: '/src/assets/images/course_programming_1797770925370.jpg',
    imageAlt: 'Dasturlash uchun tartibli ish stoli, noutbuk va daftar',
    objectives: [
      'Algoritmlar tuzish va murakkab muammoni kichik qismlarga ajratish.',
      'Zamonaviy dasturlash tilining asosiy sintaksisi va mantiqiy konstruksiyalarini o‘rganish.',
      'Xatolarni topish (debugging) va toza, o‘qilishi oson kod yozish.',
      'Konsol yoki kichik amaliy dasturlarni mustaqil ravishda yakunlash.',
    ],
    curriculum: [
      {
        title: 'Algoritmik fikrlashga kirish',
        summary: 'Blok-sxemalar, mantiqiy ketma-ketlik va masala qo‘yish.',
      },
      {
        title: 'Asosiy ma’lumot turlari va shartlar',
        summary: 'O‘zgaruvchilar, matn, sonlar va qaror qabul qilish mantiqi.',
      },
      {
        title: 'Sikllar, funksiyalar va ro‘yxatlar',
        summary: 'Takrorlanuvchi jarayonlarni avtomatlashtirish va kodni modullash.',
      },
      {
        title: 'Kichik loyiha va tahlil',
        summary: 'Amaliy topshiriqni rejalashtirish, yozish va sinovdan o‘tkazish.',
      },
    ],
    benefits: [
      'Istalgan zamonaviy dasturlash yo‘nalishiga o‘tish uchun puxta poydevor.',
      'Muammolarni tizimli tahlil qilish va mustaqil yechim izlash.',
      'Amaliy mashqlar orqali o‘ziga ishonch bilan kod yozish tajribasi.',
      'Keyingi bosqich (Web, mobil yoki AI dasturlash) uchun aniq yo‘l xaritasi.',
    ],
  },
  {
    id: 'web-dasturlash',
    slug: 'web-dasturlash',
    index: '04',
    title: 'Web-dasturlash',
    shortDescription:
      'HTML, CSS, JavaScript va React orqali saytlar yarating.',
    detailedDescription:
      'Web-dasturlash kursi zamonaviy, tezkor va barcha qurilmalarga moslashuvchan veb-saytlar hamda interfeyslar yaratishni o‘rgatadi. Semantik HTML va zamonaviy CSS dan boshlab, JavaScript va React yordamida interaktiv ilovalar tuzishgacha bo‘lgan jarayonni qamrab oladi.',
    category: 'Dasturlash',
    level: 'Boshlang‘ich va o‘rta',
    format: 'Loyiha asosida o‘qitish',
    icon: 'Globe',
    image: '/src/assets/images/course_webdev_1797770924841.jpg',
    imageAlt: 'Moslashuvchan veb-interfeys qatlamlarini ifodalovchi texnik illyustratsiya',
    objectives: [
      'Semantik HTML tuzilmasi va qulay (accessible) sahifalar yaratish.',
      'Flexbox, Grid va zamonaviy CSS yordamida moslashuvchan dizayn qurish.',
      'JavaScript yordamida sahifaga interaktivlik va mantiq qo‘shish.',
      'React komponentlari bilan zamonaviy veb-ilova ishlab chiqish va joylash.',
    ],
    curriculum: [
      {
        title: 'HTML va sahifa arxitekturasi',
        summary: 'Sarlavhalar, havolalar, formalar va semantik teglardan to‘g‘ri foydalanish.',
      },
      {
        title: 'CSS va moslashuvchan joylashuv',
        summary: 'Tipografiya, ranglar tizimi, Grid, Flexbox va mobil ekranlarga moslash.',
      },
      {
        title: 'JavaScript asoslari',
        summary: 'DOM bilan ishlash, hodisalar, massivlar va dinamik ma’lumotlar.',
      },
      {
        title: 'React va yakuniy veb-loyiha',
        summary: 'Komponentlar, holatni boshqarish (state) va saytni internetga joylash.',
      },
    ],
    benefits: [
      'Natijasi darhol brauzerda ko‘rinadigan ijodiy va texnik kasb.',
      'Kompyuter va telefon ekranlarida to‘g‘ri ishlaydigan saytlar yaratish ko‘nikmasi.',
      'Haqiqiy portfolio sifatida ko‘rsatish mumkin bo‘lgan veb-loyihalar.',
      'Zamonaviy frontend ish jarayoni va Git asoslari bilan tanishuv.',
    ],
  },
  {
    id: 'kompyuter-savodxonligi',
    slug: 'kompyuter-savodxonligi',
    index: '05',
    title: 'Kompyuter savodxonligi',
    shortDescription:
      'Kompyuter bilan samarali ishlash ko‘nikmalarini egallang.',
    detailedDescription:
      'Kompyuter savodxonligi kursi kundalik o‘qish va ofis ishlari uchun zarur bo‘lgan asosiy raqamli ko‘nikmalarni o‘rgatadi. Operatsion tizim bilan tartibli ishlash, matn va jadval muharrirlari, taqdimotlar tayyorlash hamda internet xavfsizligi kabi muhim mavzularni o‘z ichiga oladi.',
    category: 'Asosiy ko‘nikmalar',
    level: 'Noldan boshlovchilar uchun',
    format: 'Tushunarli amaliy darslar',
    icon: 'Monitor',
    image: '/src/assets/images/course_computer_literacy_1797770926038.jpg',
    imageAlt: 'Yorug‘ va tartibli zamonaviy kompyuter ish stoli',
    objectives: [
      'Operatsion tizim, fayllar va papkalarni tartibli boshqarishni o‘rganish.',
      'Hujjatlar tayyorlash, formatlash va chop etishga sozlash ko‘nikmalarini egallash.',
      'Elektron jadvallar va oddiy formulalar yordamida hisob-kitoblarni soddalashtirish.',
      'Taqdimotlar tuzish va internetdan xavfsiz foydalanish qoidalarini bilish.',
    ],
    curriculum: [
      {
        title: 'Kompyuter va fayl tizimi',
        summary: 'Asosiy sozlamalar, tezkor tugmalar va fayllarni tartiblash.',
      },
      {
        title: 'Matn hujjatlari bilan ishlash',
        summary: 'Rasmiy hujjat, jadval va ro‘yxatlarni chiroyli rasmiylashtirish.',
      },
      {
        title: 'Elektron jadvallar va taqdimotlar',
        summary: 'Ma’lumotlarni tizimlashtirish, oddiy formulalar va aniq slaydlar.',
      },
      {
        title: 'Internet va raqamli xavfsizlik',
        summary: 'Elektron pochta, bulutli xizmatlar va parol xavfsizligi.',
      },
    ],
    benefits: [
      'O‘qish va ish jarayonlarida vaqtni sezilarli tejash.',
      'Hujjatlar va taqdimotlarni professional ko‘rinishda tayyorlash.',
      'Keyingi IT kurslarini o‘zlashtirish uchun zarur boshlang‘ich baza.',
      'Onlayn xavfsizlik va shaxsiy ma’lumotlarni himoyalash bilimlari.',
    ],
  },
];

export function getCourseBySlug(slug: string | undefined): Course | undefined {
  if (!slug) return undefined;
  return COURSES.find((course) => course.slug === slug);
}
