import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Cpu,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  type CourseCategory,
} from '../data/courses';
import {
  PLATFORM_CONFIG,
  type ContactPlaceholder,
  type PillarItem,
} from '../data/platformConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AnimatedStat } from '../components/AnimatedStat';
import { ApplicationCtaSection } from '../components/ApplicationCtaSection';
import { ApplyButton } from '../components/ApplyButton';
import { CourseCard } from '../components/CourseCard';
import { MediaFrame } from '../components/MediaFrame';

function PillarIcon({ name }: { name: PillarItem['icon'] }) {
  switch (name) {
    case 'Award':
      return <Award className="h-5 w-5" aria-hidden="true" />;
    case 'Cpu':
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case 'Layers':
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case 'Users':
      return <Users className="h-5 w-5" aria-hidden="true" />;
  }
}

function ContactIcon({ name }: { name: ContactPlaceholder['icon'] }) {
  switch (name) {
    case 'Phone':
      return <Phone className="h-5 w-5" aria-hidden="true" />;
    case 'Mail':
      return <Mail className="h-5 w-5" aria-hidden="true" />;
    case 'MapPin':
      return <MapPin className="h-5 w-5" aria-hidden="true" />;
  }
}

export function HomePage() {
  useDocumentMeta({
    title: 'EDU PLATFORM — Kelajagingizni bilim bilan yarating',
    description:
      'Zamonaviy kasblar, texnologiyalar va raqamli bilimlarni o‘rgatuvchi professional ta’lim platformasi: Robototexnika, Sun’iy intellekt, Dasturlash, Web-dasturlash va Kompyuter savodxonligi.',
  });

  const [selectedCategory, setSelectedCategory] =
    useState<CourseCategory>('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'Barchasi' || course.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        course.title.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0B1221]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
        />
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Zamonaviy ta’lim platformasi
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white">
                {PLATFORM_CONFIG.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PLATFORM_CONFIG.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#kurslar"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-base font-medium text-white shadow-sm whitespace-nowrap transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <span>{PLATFORM_CONFIG.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <ApplyButton
                  size="lg"
                  variant="ghost"
                  label={PLATFORM_CONFIG.hero.secondaryCta}
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                {PLATFORM_CONFIG.hero.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-700"
                      >
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex lg:col-span-6">
              <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <MediaFrame
                  src={PLATFORM_CONFIG.hero.image}
                  alt={PLATFORM_CONFIG.hero.imageAlt}
                  aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                  loading="eager"
                  fallbackTitle={PLATFORM_CONFIG.brandName}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Courses Section */}
      <section
        id="kurslar"
        aria-labelledby="courses-heading"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="courses-heading"
              className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              O‘quv kurslari
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Yo‘nalishni tanlang, batafsil dastur bilan tanishing va o‘qishga
              ariza yuboring.
            </p>
          </div>
          <Link
            to="/kurslar"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 whitespace-nowrap transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>Barcha kurslar sahifasi</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Search & Interactive Category Filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Kurs toifalari"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900"
          >
            {COURSE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="home-course-search" className="sr-only">
              Kurslarni qidirish
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              id="home-course-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Kurs qidirish..."
              className="min-h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Qidiruvni tozalash"
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-[#0F172A]">
            <p className="text-base font-medium text-slate-900 dark:text-white">
              Qidiruv bo‘yicha kurs topilmadi
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Boshqa kalit so‘z kiritib ko‘ring yoki filtrlarni tozalang.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Barchasi');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Barcha kurslarni ko‘rsatish
            </button>
          </div>
        )}
      </section>

      {/* 3. About Us Section */}
      <section
        id="biz-haqimizda"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1221]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
              >
                {PLATFORM_CONFIG.about.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PLATFORM_CONFIG.about.text}
              </p>
              <div className="mt-8">
                <Link
                  to="/kurslar"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <span>Dasturlarni ko‘rish</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
              {PLATFORM_CONFIG.about.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="border-t border-slate-200 pt-6 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-blue-700 dark:bg-slate-800/90 dark:text-blue-400">
                      <PillarIcon name={pillar.icon} />
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-slate-500">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Statistics Section */}
      <section
        aria-labelledby="statistics-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="statistics-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
            >
              {PLATFORM_CONFIG.statistics.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {PLATFORM_CONFIG.statistics.subtitle}
            </p>
          </div>
          {PLATFORM_CONFIG.statistics.isSampleData && (
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              {PLATFORM_CONFIG.statistics.sampleNotice}
            </p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 border-y border-slate-200 py-10 lg:grid-cols-4 dark:border-slate-800">
          {PLATFORM_CONFIG.statistics.items.map((stat) => (
            <AnimatedStat key={stat.id} stat={stat} />
          ))}
        </div>
      </section>

      {/* 5. Application CTA */}
      <ApplicationCtaSection />

      {/* 6. Contact Section */}
      <section
        id="boglanish"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {PLATFORM_CONFIG.contact.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PLATFORM_CONFIG.contact.description}
            </p>

            <div className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Ijtimoiy tarmoqlar (namuna)
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {PLATFORM_CONFIG.contact.socials.map((social) => (
                  <li
                    key={social.id}
                    className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2 last:border-b-0 dark:border-slate-800/70"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {social.name}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {social.handle}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-1 lg:col-span-7">
            {PLATFORM_CONFIG.contact.items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-700 dark:bg-slate-800 dark:text-blue-400">
                  <ContactIcon name={item.icon} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-200">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
