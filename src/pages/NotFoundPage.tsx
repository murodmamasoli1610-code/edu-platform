import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Sahifa topilmadi (404) — EDU PLATFORM',
    description: 'Siz izlagan sahifa topilmadi. Bosh sahifaga yoki kurslar katalogiga qayting.',
  });

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-blue-700 dark:bg-slate-800 dark:text-blue-400">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-6 font-mono text-sm font-medium text-blue-700 tabular-nums dark:text-blue-400">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        Sahifa topilmadi
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Siz ochmoqchi bo‘lgan sahifa mavjud emas yoki manzil noto‘g‘ri kiritilgan.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Bosh sahifaga qaytish</span>
        </Link>
        <Link
          to="/kurslar"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          Kurslarni ko‘rish
        </Link>
      </div>
    </section>
  );
}
