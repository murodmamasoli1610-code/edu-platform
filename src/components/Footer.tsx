import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, Instagram, Youtube } from 'lucide-react';
import { COURSES } from '../data/courses';
import { PLATFORM_CONFIG } from '../data/platformConfig';
import type { NavItem } from '../data/platformConfig';

function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case 'telegram':
      return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-4 w-4" aria-hidden="true" />;
    default:
      return null;
  }
}

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (item: NavItem) => {
    if (item.sectionId) {
      if (location.pathname === '/') {
        const element = document.getElementById(item.sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.replaceState(null, '', `/#${item.sectionId}`);
          return;
        }
      }
      navigate(`/#${item.sectionId}`);
    } else {
      navigate(item.to);
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070D1A]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white"
            >
              {PLATFORM_CONFIG.brandName}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {PLATFORM_CONFIG.shortDescription}
            </p>

            <div className="mt-6">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Ijtimoiy tarmoqlar (namuna havolalar)
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {PLATFORM_CONFIG.contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={`${social.name} — havola hali biriktirilmagan`}
                    title={`${social.name}: ${social.handle}`}
                    onClick={(event) => {
                      if (!social.isConfigured) {
                        event.preventDefault();
                        if (location.pathname === '/') {
                          document
                            .getElementById('boglanish')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          navigate('/#boglanish');
                        }
                      }
                    }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-400"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              Sahifalar
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PLATFORM_CONFIG.navItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400 cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              Kurslar
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/kurslar/${course.slug}`}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>
            © {PLATFORM_CONFIG.copyrightYear} {PLATFORM_CONFIG.brandName}. Barcha
            huquqlar himoyalangan.
          </p>
          <p>Arizalar rasmiy Google Forms orqali qabul qilinadi.</p>
        </div>
      </div>
    </footer>
  );
}
