import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { DanfoOneLogoFull } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { LinkButton } from './Button';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/drivers', label: 'For Drivers' },
  { to: '/bus-rentals', label: 'Bus Rentals' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-soft backdrop-blur-md dark:bg-ink-900/90'
          : 'bg-white/0 dark:bg-ink-900/0'
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Main navigation">
        <Link to="/" aria-label="DanfoOne home">
          <DanfoOneLogoFull />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-brand-500 dark:text-brand-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LinkButton to="/contact" size="md" className="hidden sm:inline-flex">
            Download the App
          </LinkButton>
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-white dark:bg-ink-900 lg:hidden">
          <div className="container-site flex h-full flex-col gap-1 pt-6 pb-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3.5 text-base font-bold transition-colors ${
                    isActive
                      ? 'bg-brand-500/10 text-brand-500 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-auto pt-6">
              <LinkButton to="/contact" size="lg" className="w-full">
                Download the App
              </LinkButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
