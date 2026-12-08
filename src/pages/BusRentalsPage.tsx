import { useState } from 'react';
import { BusFront, CheckCircle2, PartyPopper, GraduationCap, Church, Briefcase, Users, Heart } from 'lucide-react';
import { LinkButton } from '@/components/Button';
import { PageHero, SectionHeading } from '@/components/Section';
import { RentalForm, EVENT_TYPES } from '@/components/RentalForm';
import { usePageMeta } from '@/lib/usePageMeta';

const AUDIENCE_ICONS: Record<string, React.ReactNode> = {
  Wedding: <PartyPopper size={18} />,
  'School trip': <GraduationCap size={18} />,
  'Church programme': <Church size={18} />,
  'Corporate event': <Briefcase size={18} />,
  Conference: <Users size={18} />,
  Funeral: <Heart size={18} />,
};

export function BusRentalsPage() {
  usePageMeta(
    'Bus Rentals — Need a Bus for Your Group?',
    'Request a bus through DanfoOne for weddings, school trips, church programmes, corporate events, conferences and group journeys.'
  );

  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        title="Need a Bus for Your Group?"
        description="DanfoOne supports group transportation and bus rental enquiries — tell us what you're planning and we'll help you move everyone together."
      />

      {/* Use cases */}
      <section className="py-16">
        <div className="container-site">
          <div className="flex flex-wrap justify-center gap-3">
            {EVENT_TYPES.slice(0, 9).map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-ink-800 dark:text-slate-300"
              >
                {AUDIENCE_ICONS[t] ?? <BusFront size={14} className="text-gold-500" />}
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading
            eyebrow="How it works"
            title="From Request to Ride."
            description="Availability depends on the current DanfoOne service area and rollout."
          />
          <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-3">
            {[
              ['1', 'Tell us your plan', 'Share your route, date and group size through the request form.'],
              ['2', 'We coordinate', 'Our team reviews your request and works out the right vehicle for your group.'],
              ['3', 'You get a response', "We'll confirm availability, details and next steps with you directly."],
            ].map(([n, t, b]) => (
              <div key={n} className="card p-6 text-center">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-400 text-base font-extrabold text-ink-950">
                  {n}
                </span>
                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{t}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request form */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Request a bus"
            title="Tell Us About Your Journey."
            description="Fill in the details below and our team will get back to you."
          />
          <div className="mx-auto mt-12 max-w-2xl">
            {submitted ? (
              <div className="card flex flex-col items-center p-10 text-center">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Request received!</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Thank you — your bus rental request has been submitted successfully. Our
                  team will review it and get back to you shortly.
                </p>
                <LinkButton to="/" size="lg" variant="outline" className="mt-8">
                  Back to Home
                </LinkButton>
              </div>
            ) : (
              <div className="card p-6 sm:p-10">
                <RentalForm onSuccess={() => setSubmitted(true)} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
