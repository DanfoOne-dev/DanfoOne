import { useState } from 'react';
import { BusFront, MapPin, Network, UserPlus, Map as MapIcon, Wrench, TrendingUp } from 'lucide-react';
import { PageHero, SectionHeading, FeatureCard } from '@/components/Section';
import { DriverForm } from '@/components/DriverForm';
import { usePageMeta } from '@/lib/usePageMeta';

const IMG_DRIVERS =
  'https://images.pexels.com/photos/37567064/pexels-photo-37567064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function DriversPage() {
  usePageMeta(
    'For Drivers — Move With DanfoOne',
    'Join the DanfoOne network as a driver or fleet operator. Reach more passengers, gain digital visibility and participate in a growing mobility ecosystem.'
  );

  return (
    <>
      <PageHero
        title="Move With DanfoOne."
        description="DanfoOne connects transportation providers with the passengers and opportunities that keep them moving."
      />

      {/* Driver benefits */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="For drivers"
            title="Why Join the Network?"
            description="DanfoOne is designed to bring drivers and transportation providers into one connected ecosystem."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon={<UserPlus size={22} />} title="Access to More Passengers">
              Be discoverable to people actively looking for transportation.
            </FeatureCard>
            <FeatureCard icon={<MapPin size={22} />} title="Digital Visibility">
              Your service, discoverable in a modern app — not just by word of mouth.
            </FeatureCard>
            <FeatureCard icon={<Network size={22} />} title="Organized Opportunities">
              Structured transportation opportunities within one ecosystem.
            </FeatureCard>
            <FeatureCard icon={<BusFront size={22} />} title="Better Journey Coordination">
              Fewer unknowns, smoother trips, clearer expectations.
            </FeatureCard>
            <FeatureCard icon={<TrendingUp size={22} />} title="A Growing Network">
              Be part of a mobility platform designed to grow across Nigeria.
            </FeatureCard>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-slate-500 dark:text-slate-500">
            Participation details depend on the current DanfoOne service area and rollout.
          </p>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <img
            src={IMG_DRIVERS}
            alt="A yellow danfo bus on a Nigerian street during the day"
            loading="lazy"
            className="mx-auto aspect-[16/7] w-full max-w-4xl rounded-3xl object-cover shadow-lift"
          />
        </div>
      </section>

      {/* Fleet operators */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="For fleet operators"
            title="Bring Your Fleet Into the Network."
            description="DanfoOne supports the connection between fleet operators and transportation demand."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon={<BusFront size={22} />} title="Vehicle Onboarding">
              Get your vehicles discoverable within the ecosystem.
            </FeatureCard>
            <FeatureCard icon={<UserPlus size={22} />} title="Driver Assignment">
              Organize which drivers operate which vehicles.
            </FeatureCard>
            <FeatureCard icon={<Network size={22} />} title="Fleet Participation">
              Put your capacity to work where demand exists.
            </FeatureCard>
            <FeatureCard icon={<MapIcon size={22} />} title="Transportation Coordination">
              Coordinate journeys across your fleet and the network.
            </FeatureCard>
            <FeatureCard icon={<Wrench size={22} />} title="Fleet Management Tools">
              Deeper fleet-management capabilities are on the roadmap.
            </FeatureCard>
          </div>
          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600 dark:text-gold-300">
              Fleet management tools — coming soon
            </span>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading
            eyebrow="Apply"
            title="Become a DanfoOne Driver."
            description="Tell us a bit about yourself and your vehicle. Our team reviews every application."
          />
          <div className="mx-auto mt-12 max-w-2xl">
            <div className="card p-6 sm:p-10">
              <DriverForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
