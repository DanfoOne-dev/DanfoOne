import { Smartphone, Compass, MapPin, MoveRight, BusFront, Users, Ship, Wallet, Route, Clock3, Map as MapIcon } from 'lucide-react';
import { LinkButton } from '@/components/Button';
import { PageHero, SectionHeading, StepCard, FeatureCard } from '@/components/Section';
import { PhoneMockup } from '@/components/PhoneMockup';
import { AppStoreButtons } from '@/components/AppStoreButtons';
import { usePageMeta } from '@/lib/usePageMeta';

export function HowItWorksPage() {
  usePageMeta(
    'How DanfoOne Works — Discover, Plan and Move',
    'DanfoOne makes it simple: download the app, explore transportation options, plan your journey and move with confidence.'
  );

  return (
    <>
      <PageHero
        title="How DanfoOne Works"
        description="Four simple steps between you and a smarter journey — from download to movement."
      />

      <section className="py-20">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="grid gap-5 sm:grid-cols-2">
              <StepCard number="01" title="Download">
                Get the DanfoOne mobile app.
              </StepCard>
              <StepCard number="02" title="Explore">
                Discover transportation options and relevant journey information.
              </StepCard>
              <StepCard number="03" title="Plan">
                Choose the appropriate transportation option for your journey.
              </StepCard>
              <StepCard number="04" title="Move">
                Use the DanfoOne experience to navigate your journey.
              </StepCard>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <PhoneMockup className="animate-float" />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading
            eyebrow="What's inside"
            title="What You Can Do in the App."
            description="Availability depends on the current DanfoOne service area and rollout. Some capabilities are introduced progressively."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon={<Compass size={22} />} title="Transportation Discovery">
              See what's available around you, more easily than ever.
            </FeatureCard>
            <FeatureCard icon={<Route size={22} />} title="Route Awareness">
              Understand available routes and journey options.
            </FeatureCard>
            <FeatureCard icon={<Clock3 size={22} />} title="Journey Information">
              Get useful information before and during a journey.
            </FeatureCard>
            <FeatureCard icon={<MapPin size={22} />} title="Pre-Booking">
              Where supported, reserve transportation ahead of time.
            </FeatureCard>
            <FeatureCard icon={<Ship size={22} />} title="Charter">
              Hire transportation for groups and events.
            </FeatureCard>
            <FeatureCard icon={<Wallet size={22} />} title="Cashless Options">
              Digital payment experiences where available.
            </FeatureCard>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-5 py-2.5 text-sm font-bold text-brand-500 dark:bg-brand-500/15 dark:text-brand-300">
            <Smartphone size={16} /> The experience lives in the app
          </div>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Start Your First Smarter Journey.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-400">
            Download the DanfoOne app and see how simple movement can be.
          </p>
          <AppStoreButtons className="mt-8 justify-center" />
          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-500">
            <Users size={13} /> Driver? <MoveRight size={13} />{' '}
            <LinkButton to="/drivers" variant="ghost" className="px-1 py-0 text-xs font-bold text-brand-500 dark:text-brand-300">
              Join the network
            </LinkButton>
            <BusFront size={13} /> Need a bus?{' '}
            <LinkButton to="/bus-rentals" variant="ghost" className="px-1 py-0 text-xs font-bold text-brand-500 dark:text-brand-300">
              Request one
            </LinkButton>
          </p>
        </div>
      </section>
    </>
  );
}
