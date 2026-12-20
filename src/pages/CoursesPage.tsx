import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  type CourseCategory,
} from '../data/courses';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ApplicationCtaSection } from '../components/ApplicationCtaSection';
import { CourseCard } from '../components/CourseCard';

export function CoursesPage() {
  useDocumentMeta({
    title: 'Kurslar katalogi — EDU PLATFORM',
    description:
      'Robototexnika, Sun’iy intellekt, Dasturlash, Web-dasturlash va Kompyuter savodxonligi kurslari bo‘yicha to‘liq katalog.',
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
        course.detailedDescription.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1221]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
              Bosh sahifa
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-slate-900 dark:text-slate-100">
              Kurslar
            </span>
          </nav>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Barcha kurslar
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            O‘zingizga mos yo‘nalishni topish uchun toifalar bo‘yicha saralang
            yoki qidiruv maydonidan foydalaning.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Kurs toifalari bo‘yicha filtrlash"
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
                  className={`min-h-10 rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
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

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="catalog-course-search" className="sr-only">
              Kurs nomini yoki tavsifini qidirish
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              id="catalog-course-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Masalan: React, Arduino, AI..."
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

        <p className="mt-6 text-sm text-slate-500 tabular-nums dark:text-slate-400">
          Topilgan kurslar: <strong className="font-semibold text-slate-900 dark:text-white">{filteredCourses.length}</strong> / {COURSES.length}
        </p>

        {filteredCourses.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-[#0F172A]">
            <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
              Mos kurs topilmadi
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Qidiruv so‘zini o‘zgartiring yoki barcha kurslar ro‘yxatiga qayting.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Barchasi');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </section>

      <ApplicationCtaSection />
    </div>
  );
}
