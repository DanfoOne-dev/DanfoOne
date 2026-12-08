export function AppStoreButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <span
        title="Link coming soon"
        className="inline-flex cursor-default items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-5 py-3 opacity-80 dark:border-white/15 dark:bg-ink-800"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8.85-.17 2.16-.83 3.37-.71 1.13.09 2.26.62 2.97 1.55-2.72 1.67-2.19 5.17.5 6.32-.62 1.66-1.44 3.32-2.92 5.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
        <span className="text-left">
          <span className="block text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Coming soon on
          </span>
          <span className="block text-sm font-bold text-slate-900 dark:text-white">App Store</span>
        </span>
      </span>
      <span
        title="Link coming soon"
        className="inline-flex cursor-default items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-5 py-3 opacity-80 dark:border-white/15 dark:bg-ink-800"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M3.6 2.3c.3-.3.8-.3 1.2-.1l10.3 5.9-2.5 2.5L3.6 2.3zm-1 1.1c-.1.2-.1.4-.1.6v16c0 .2 0 .4.1.6l9.9-8.6L2.6 3.4zm11.9 7.4 2.7 2.2-2.7 2.2-2.6-2.2 2.6-2.2zm1.5-1 3.6 2.1c.9.5.9 1.7 0 2.2l-3.6 2.1-2.9-2.4 2.9-4z" />
        </svg>
        <span className="text-left">
          <span className="block text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Coming soon on
          </span>
          <span className="block text-sm font-bold text-slate-900 dark:text-white">Google Play</span>
        </span>
      </span>
    </div>
  );
}
