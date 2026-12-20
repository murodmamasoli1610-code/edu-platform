# EDU PLATFORM

Zamonaviy texnologiyalar va raqamli kasblarni o‘rgatuvchi professional ta’lim platformasi veb-sayti.

## Asosiy imkoniyatlar

- **To‘liq moslashuvchan dizayn** — kompyuter, planshet va mobil ekranlarda qulay ishlaydi.
- **Yorug‘ va qorong‘i rejim (Light / Dark mode)** — foydalanuvchi tanlovi brauzerda saqlanadi.
- **Kurslar katalogi va qidiruv** — toifa bo‘yicha filtrlash va tezkor qidiruv.
- **Dinamik kurs sahifalari** — har bir kurs uchun alohida `/kurslar/:slug` sahifasi.
- **Google Forms integratsiyasi** — barcha "Ariza topshirish" tugmalari rasmiy Google Forms anketasini yangi oynada (`target="_blank" rel="noopener noreferrer"`) ochadi.
- **Animatsiyali statistika** — namuna qiymatlar sifatida aniq belgilangan va bitta faylda sozlanadi.
- **SEO va qulaylik** — OpenGraph, Twitter Card, Schema.org JSON-LD va klaviatura navigatsiyasi.
- **Maxsus 404 sahifa** — noto‘g‘ri havolalar uchun foydalanuvchiga qulay yo‘naltirish.

## Texnologiyalar

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router
- Lucide React

## Loyiha tuzilmasi

```text
src/
  assets/images/   # Loyihaga biriktirilgan vizual rasmlar
  components/      # Qayta ishlatiladigan UI komponentlar
  data/            # Kurslar va platforma sozlamalari (tahrirlash uchun qulay)
  hooks/           # Theme, SEO va scroll hooklari
  layouts/         # Asosiy sahifa shabloni (Header, Footer, BackToTop)
  pages/           # HomePage, CoursesPage, CourseDetailsPage, NotFoundPage
  App.tsx          # Marshrutlash (React Router)
  index.css        # Tailwind CSS va shrift sozlamalari
  main.tsx         # Kirish nuqtasi
```

## O‘rnatish va ishga tushirish

```bash
npm install
npm run dev
```

Ishlab chiqarish (production) uchun yig‘ish:

```bash
npm run build
npm run preview
```

## Ma’lumotlarni tahrirlash

1. **Google Forms havolasi, statistika (namuna qiymatlar), "Biz haqimizda" va aloqa maydonlari**:
   `src/data/platformConfig.ts` faylini tahrirlang.
   Haqiqiy ko‘rsatkichlar kiritilgach `statistics.isSampleData` qiymatini `false` ga o‘zgartirishingiz mumkin.
2. **Kurslar ro‘yxati va dasturlari**:
   `src/data/courses.ts` faylini tahrirlang.

## Vercel ga joylash (Deployment)

1. Loyihani GitHub omboriga (repository) yuklang.
2. [Vercel](https://vercel.com/) panelida **Add New Project** ni bosing va GitHub omboringizni tanlang.
3. Build buyrug‘i: `npm run build`, Output directory: `dist` (Vercel avtomatik aniqlaydi).
4. Loyihadagi `vercel.json` fayli React Router marshrutlari (`/kurslar`, `/kurslar/:slug`) sahifa yangilanganda ham to‘g‘ri ishlashini ta’minlaydi.
