import { Link } from 'react-router-dom';
import { Download, Mail } from 'lucide-react';
import { DanfoOneLogoFull } from './Logo';

const FOOTER_NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/drivers', label: 'Drivers' },
  { to: '/bus-rentals', label: 'Bus Rentals' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

const FOOTER_PRODUCT = [
  { to: '/contact', label: 'Download App' },
  { to: '/drivers', label: 'Become a Driver' },
  { to: '/bus-rentals', label: 'Rent a Bus' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-ink-950">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <DanfoOneLogoFull />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              DanfoOne is a Nigerian transportation technology company making everyday
              transportation easier, smarter and more connected.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-500">
              Company
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-slate-700 transition-colors hover:text-brand-500 dark:text-slate-300 dark:hover:text-brand-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Product links">
            <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-500">
              Product
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_PRODUCT.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-brand-500 dark:text-slate-300 dark:hover:text-brand-300"
                  >
                    {item.label === 'Download App' && <Download size={13} />}
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-brand-500 dark:text-slate-300 dark:hover:text-brand-300"
                >
                  <Mail size={13} />
                  Support
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center dark:border-white/10">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} DanfoOne. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="cursor-default text-xs text-slate-400 dark:text-slate-600" title="Coming soon">
              Privacy Policy
            </span>
            <span className="cursor-default text-xs text-slate-400 dark:text-slate-600" title="Coming soon">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
