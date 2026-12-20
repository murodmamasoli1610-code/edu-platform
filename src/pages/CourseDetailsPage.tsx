import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
} from 'lucide-react';
import { COURSES, getCourseBySlug } from '../data/courses';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ApplicationCtaSection } from '../components/ApplicationCtaSection';
import { ApplyButton } from '../components/ApplyButton';
import { CourseIcon } from '../components/CourseIcon';
import { MediaFrame } from '../components/MediaFrame';

export function CourseDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = getCourseBySlug(slug);

  useDocumentMeta({
    title: course
      ? `${course.title} — EDU PLATFORM`
      : 'Kurs topilmadi — EDU PLATFORM',
    description: course
      ? course.shortDescription
      : 'So‘ralgan kurs mavjud emas. Barcha mavjud kurslar katalogini ko‘ring.',
  });

  if (!course) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-medium text-blue-700 dark:text-blue-400">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Bunday kurs topilmadi
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          Havola noto‘g‘ri bo‘lishi yoki kurs manzili o‘zgargan bo‘lishi mumkin.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/kurslar"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Barcha kurslarga qaytish</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedCourses = COURSES.filter((item) => item.id !== course.id).slice(
    0,
    3
  );

  return (
    <div>
      {/* Course Header */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1221]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400"
          >
            <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
              Bosh sahifa
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <Link
              to="/kurslar"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Kurslar
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="font-medium text-slate-900 dark:text-slate-100">
              {course.title}
            </span>
          </nav>

          <div className="mt-8 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <span className="font-mono tabular-nums">{course.index}</span>
                <span aria-hidden="true">·</span>
                <span>{course.category}</span>
                <span aria-hidden="true">·</span>
                <span>{course.level}</span>
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-blue-700 dark:bg-slate-800 dark:text-blue-400">
                  <CourseIcon name={course.icon} className="h-6 w-6" />
                </div>
                <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                  {course.title}
                </h1>
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {course.detailedDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ApplyButton size="lg" label="Ariza topshirish" />
                <Link
                  to="/kurslar"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-base font-medium text-slate-900 whitespace-nowrap transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Boshqa kurslar</span>
                </Link>
              </div>
            </div>

            <div className="flex lg:col-span-6">
              <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <MediaFrame
                  src={course.image}
                  alt={course.imageAlt}
                  aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                  loading="eager"
                  fallbackIcon={<CourseIcon name={course.icon} className="h-8 w-8" />}
                  fallbackTitle={course.title}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            {/* Learning Objectives */}
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                O‘quv maqsadlari
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Kurs yakunida o‘quvchi quyidagi aniq natijalarga erishadi.
              </p>
              <ul className="mt-6 space-y-4">
                {course.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-3 border-b border-slate-200/80 pb-4 last:border-b-0 dark:border-slate-800"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
                      {objective}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What students will learn */}
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Nimalarni o‘rganasiz
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Kurs dasturi ketma-ket amaliy bosqichlarga ajratilgan.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {course.curriculum.map((module, idx) => (
                  <div
                    key={module.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <span className="font-mono text-xs font-medium text-blue-700 tabular-nums dark:text-blue-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">
                      {module.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {module.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Kurs afzalliklari
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {course.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 border-t border-slate-200 pt-4 dark:border-slate-800"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A]">
              <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                Kursga yozilish
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Ushbu kursga ariza topshirish uchun rasmiy Google Forms
                anketasini to‘ldiring.
              </p>

              <dl className="mt-6 space-y-3 border-y border-slate-200 py-5 text-sm dark:border-slate-800">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Yo‘nalish</dt>
                  <dd className="font-medium text-slate-950 dark:text-white">
                    {course.category}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Daraja</dt>
                  <dd className="font-medium text-slate-950 dark:text-white">
                    {course.level}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Format</dt>
                  <dd className="font-medium text-slate-950 dark:text-white">
                    {course.format}
                  </dd>
                </div>
              </dl>

              <ApplyButton
                size="lg"
                variant="primary"
                className="mt-6 w-full"
                label="Ariza topshirish"
              />
              <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
                Havola yangi brauzer oynasida ochiladi.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Courses */}
      <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1221]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Boshqa yo‘nalishlar
            </h2>
            <Link
              to="/kurslar"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>Barchasi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {relatedCourses.map((item) => (
              <Link
                key={item.id}
                to={`/kurslar/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-blue-700"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-950 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {item.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-400">
                  <span>Batafsil</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ApplicationCtaSection />
    </div>
  );
}
