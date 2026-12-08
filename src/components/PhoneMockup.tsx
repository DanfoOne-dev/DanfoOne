import { MapPin, CalendarClock, Ship, BusFront } from 'lucide-react';

const GOLD = '#FFD429';
const BLUE = '#4C8DF6';

function ScreenHeader() {
  return (
    <div className="flex items-center justify-between px-5 pt-5">
      <div className="h-8 w-8 rounded-full bg-ink-700" />
      <div className="h-2 w-16 rounded-full bg-ink-700" />
      <div className="flex gap-1.5">
        <div className="h-2 w-2 rounded-full bg-ink-700" />
        <div className="h-2 w-2 rounded-full bg-ink-700" />
      </div>
    </div>
  );
}

function RouteCard() {
  return (
    <div className="rounded-2xl bg-ink-700/80 p-4">
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center gap-1 pt-1">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: GOLD }} />
          <span className="h-6 w-px border-l border-dashed border-slate-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-400" />
        </div>
        <div className="flex-1 space-y-3">
          <div className="h-3 w-3/4 rounded-full bg-slate-400/70" />
          <div className="h-3 w-1/2 rounded-full bg-slate-500/60" />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          <BusFront size={14} style={{ color: GOLD }} />
          <span>Danfo · 12 min away</span>
        </div>
        <span
          className="rounded-full px-3 py-1 text-[11px] font-bold text-ink-950"
          style={{ background: GOLD }}
        >
          ₦
        </span>
      </div>
    </div>
  );
}

function ActionCard({
  icon,
  title,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  accent: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl p-4 ${
        accent ? 'bg-brand-500' : 'bg-ink-700/80'
      }`}
    >
      <div
        className="flex h-9 w-9 items-center justify-center rounded-xl"
        style={{ background: accent ? 'rgba(255,255,255,0.18)' : 'rgba(255,212,41,0.14)' }}
      >
        {icon}
      </div>
      <div>
        <p className={`text-sm font-bold ${accent ? 'text-white' : 'text-slate-100'}`}>{title}</p>
        <p className={`text-[11px] ${accent ? 'text-blue-100' : 'text-slate-400'}`}>{sub}</p>
      </div>
    </div>
  );
}

export function PhoneMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-[280px] ${className}`}>
      <div className="rounded-[2.6rem] border-[10px] border-ink-700 bg-ink-900 shadow-lift ring-1 ring-white/10">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 pb-6">
          <div className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-ink-700" />
          <ScreenHeader />
          <div className="px-5 pt-6">
            <p className="text-[11px] text-slate-400">Good morning,</p>
            <h3 className="text-2xl font-extrabold text-white">Where to?</h3>
          </div>
          <div className="mt-4 space-y-3 px-5">
            <div className="flex items-center gap-2.5 rounded-xl bg-ink-800 px-4 py-3 ring-1 ring-white/10">
              <MapPin size={16} style={{ color: GOLD }} />
              <span className="text-xs text-slate-400">Enter your destination…</span>
            </div>
            <RouteCard />
            <ActionCard
              icon={<CalendarClock size={16} style={{ color: GOLD }} />}
              title="Pre-book a trip"
              sub="Reserve ahead of time"
              accent={false}
            />
            <ActionCard
              icon={<Ship size={16} className="text-white" />}
              title="Charter a bus"
              sub="For groups & events"
              accent={true}
            />
          </div>
        </div>
      </div>
      {/* floating route line */}
      <svg
        className="pointer-events-none absolute -right-14 top-1/2 hidden -translate-y-1/2 lg:block"
        width="120"
        height="220"
        viewBox="0 0 120 220"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 200 C 60 190, 20 120, 70 100 S 110 40, 60 20"
          stroke={BLUE}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-dash-flow"
        />
        <circle cx="4" cy="200" r="5" fill={GOLD} />
        <circle cx="60" cy="20" r="5" fill={BLUE} />
      </svg>
    </div>
  );
}

export function PhoneMockupMini({ className = '' }: { className?: string }) {
  return (
    <div className={`mx-auto w-[220px] ${className}`}>
      <div className="rounded-[2.2rem] border-8 border-ink-700 bg-ink-900 shadow-lift ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[1.7rem] bg-ink-900 pb-5">
          <div className="mx-auto mt-1.5 h-1 w-14 rounded-full bg-ink-700" />
          <div className="px-4 pt-4">
            <p className="text-[10px] text-slate-400">Your journey</p>
            <h4 className="text-base font-extrabold text-white">On the move</h4>
          </div>
          <div className="mt-3 space-y-2.5 px-4">
            <div className="rounded-xl bg-ink-700/80 p-3">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-2/3 rounded-full bg-slate-400/70" />
                <span className="text-[10px] font-bold text-gold-400">Live</span>
              </div>
              <div className="mt-2.5 h-1.5 w-1/2 rounded-full bg-slate-500/60" />
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink-800">
                <div className="h-full w-2/3 rounded-full bg-brand-400" />
              </div>
            </div>
            <div className="rounded-xl bg-brand-500 p-3">
              <div className="h-2.5 w-1/2 rounded-full bg-white/80" />
              <div className="mt-2 h-2 w-3/4 rounded-full bg-white/40" />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-ink-700/80 px-3 py-2.5">
              <div className="h-2.5 w-1/3 rounded-full bg-slate-400/70" />
              <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-ink-950" style={{ background: GOLD }}>
                Pay
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
