import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Course } from '../data/courses';
import { ApplyButton } from './ApplyButton';
import { CourseIcon } from './CourseIcon';
import { MediaFrame } from './MediaFrame';

interface CourseCardProps {
  course: Course;
  className?: string;
}

export function CourseCard({ course, className = '' }: CourseCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-[#0F172A] ${className}`}
    >
      <Link
        to={`/kurslar/${course.slug}`}
        className="block focus-visible:outline-offset-[-2px]"
        aria-label={`${course.title} kursi haqida batafsil`}
      >
        <MediaFrame
          src={course.image}
          alt={course.imageAlt}
          aspectClassName="aspect-[4/3]"
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackIcon={<CourseIcon name={course.icon} className="h-6 w-6" />}
          fallbackTitle={course.title}
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="font-mono tabular-nums">{course.index}</span>
          <span aria-hidden="true">·</span>
          <span>{course.category}</span>
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-700 dark:bg-slate-800 dark:text-blue-400">
            <CourseIcon name={course.icon} className="h-[18px] w-[18px]" />
          </div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
            <Link
              to={`/kurslar/${course.slug}`}
              className="hover:text-blue-700 transition-colors dark:hover:text-blue-400"
            >
              {course.title}
            </Link>
          </h3>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {course.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800/80">
          <Link
            to={`/kurslar/${course.slug}`}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 whitespace-nowrap transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span>Batafsil</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <ApplyButton
            size="sm"
            variant="primary"
            className="flex-1"
            label="Ariza topshirish"
          />
        </div>
      </div>
    </article>
  );
}
