import { PLATFORM_CONFIG } from '../data/platformConfig';
import { ApplyButton } from './ApplyButton';

interface ApplicationCtaSectionProps {
  heading?: string;
  description?: string;
}

export function ApplicationCtaSection({
  heading = PLATFORM_CONFIG.applicationCta.heading,
  description = PLATFORM_CONFIG.applicationCta.description,
}: ApplicationCtaSectionProps) {
  return (
    <section
      aria-labelledby="application-cta-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B152B] via-[#102145] to-[#0B152B] px-6 py-12 text-white sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <h2
            id="application-cta-heading"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>

        <div className="relative mt-8 flex flex-col items-start gap-3 lg:mt-0 lg:shrink-0 lg:items-end">
          <ApplyButton
            size="lg"
            variant="light"
            label={PLATFORM_CONFIG.applicationCta.buttonLabel}
          />
          <p className="text-xs text-slate-300/90">
            {PLATFORM_CONFIG.applicationCta.note}
          </p>
        </div>
      </div>
    </section>
  );
}
