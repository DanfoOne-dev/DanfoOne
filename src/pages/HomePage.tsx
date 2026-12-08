import { ArrowRight, BusFront, Smartphone, Map, Users, ShieldCheck, Clock3, Wallet, Route } from 'lucide-react';
import { LinkButton } from '@/components/Button';
import { Badge, FeatureCard, SectionHeading, StepCard } from '@/components/Section';
import { PhoneMockup, PhoneMockupMini } from '@/components/PhoneMockup';
import { AppStoreButtons } from '@/components/AppStoreButtons';
import { Accordion, AccordionItem } from '@/components/Accordion';
import { usePageMeta } from '@/lib/usePageMeta';

const IMG_LAGOS_DAY =
  'https://images.pexels.com/photos/37837067/pexels-photo-37837067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const IMG_LAGOS_STREET =
  'https://images.pexels.com/photos/36687078/pexels-photo-36687078.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function HomePage() {
  usePageMeta(
    'DanfoOne — Smarter, More Connected Transportation',
    'DanfoOne makes everyday transportation easier, smarter and more connected. Discover transportation, plan journeys and connect with a growing mobility ecosystem.'
  );

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_20%,rgba(37,99,235,0.12),transparent)] dark:bg-[radial-gradient(60%_50%_at_70%_20%,rgba(37,99,235,0.25),transparent)]"
        />
        <div className="container-site relative grid items-center gap-14 lg:grid-cols-2">
          <div className="animate-fade-up">
            <Badge>
              <BusFront size={13} /> Transportation technology, made for Nigeria
            </Badge>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl">
              Your Ride.
              <br />
              Our <span className="text-gold-400">Priority.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Making everyday transportation easier, smarter, and more connected — for
              passengers, drivers and fleet operators across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to="/contact" size="lg">
                Download the App <ArrowRight size={18} />
              </LinkButton>
              <LinkButton to="/how-it-works" size="lg" variant="outline">
                How DanfoOne Works
              </LinkButton>
            </div>
          </div>

          <div className="animate-fade-up lg:justify-self-end" style={{ animationDelay: '150ms' }}>
            <PhoneMockup className="animate-float" />
          </div>
        </div>
      </section>

      {/* ── PROBLEM ──────────────────────────────────────── */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="The reality"
            title="Getting Around Shouldn't Be This Complicated."
            description="Everyday transportation in Nigeria works — but it asks a lot of the people who use it."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Hard to discover', 'Finding available transportation often means guesswork, waiting by the roadside or word of mouth.'],
              ['Route uncertainty', 'Knowing which option goes where — and when — is rarely straightforward.'],
              ['Long waits', 'Time is lost every day waiting for the right bus or the right moment to move.'],
              ['Missing information', 'Journey details passengers care about are often unavailable before departure.'],
              ['Group coordination', 'Moving a group together — weddings, schools, events — is still an offline scramble.'],
              ['Limited visibility', 'Passengers and transport providers barely see each other, so capacity and demand stay disconnected.'],
            ].map(([title, body]) => (
              <div key={title} className="card p-6">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION ─────────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading
            eyebrow="The solution"
            title="A Smarter Way To Move."
            description="DanfoOne is a technology layer that connects transportation users and transportation providers — making movement more discoverable, connected and organized."
          />
          <div className="mx-auto mt-14 grid max-w-4xl items-center gap-6 md:grid-cols-3">
            {[
              { icon: <Users size={22} />, label: 'Passengers', body: 'Looking for better ways to move every day.' },
              { icon: <Smartphone size={22} />, label: 'DanfoOne Technology', body: 'The connecting layer for discovery, planning and coordination.' },
              { icon: <BusFront size={22} />, label: 'Drivers & Providers', body: 'Transportation operators ready to serve demand.' },
            ].map((item, i) => (
              <div key={item.label} className="relative">
                <div className="card h-full p-6 text-center">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500 dark:bg-brand-500/15 dark:text-brand-300">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.label}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.body}</p>
                </div>
                {i < 2 && (
                  <svg
                    className="mx-auto my-2 h-4 w-full text-brand-400/50 md:absolute md:-right-4 md:top-1/2 md:my-0 md:w-8 md:-translate-y-1/2 md:rotate-90 md:scale-y-150"
                    viewBox="0 0 32 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M0 8h26" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
                    <path d="M22 3l6 5-6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Simple by design" title="How DanfoOne Works" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StepCard number="01" title="Download">
              Get the DanfoOne mobile app on your smartphone.
            </StepCard>
            <StepCard number="02" title="Explore">
              Discover transportation options and relevant journey information.
            </StepCard>
            <StepCard number="03" title="Plan">
              Choose the transportation option that fits your journey.
            </StepCard>
            <StepCard number="04" title="Move">
              Use the DanfoOne experience to navigate your journey with confidence.
            </StepCard>
          </div>
          <div className="mt-10 text-center">
            <LinkButton to="/how-it-works" variant="outline" size="lg">
              See it in detail <ArrowRight size={16} />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* ── APP SHOWCASE ─────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading
            eyebrow="The app"
            title="Your Everyday Transport Companion."
            description="The DanfoOne mobile app is where the transportation experience lives — discovery, journey information, pre-booking where available, and more."
          />
          <div className="mt-14 grid items-center gap-10 lg:grid-cols-3">
            <PhoneMockupMini className="animate-float" />
            <div className="space-y-4">
              {[
                { icon: <Map size={18} />, title: 'Transportation discovery', body: 'Find relevant options near you.' },
                { icon: <Route size={18} />, title: 'Route awareness', body: 'Understand routes and journey options before you commit.' },
                { icon: <Clock3 size={18} />, title: 'Journey information', body: 'Useful details before and during your journey.' },
              ].map((f) => (
                <div key={f.title} className="card flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-600 dark:text-gold-300">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{f.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Get the app</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Availability depends on the current DanfoOne service area and rollout.
              </p>
              <AppStoreButtons className="mt-6 justify-center lg:justify-start" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Capabilities" title="One Connected Mobility Ecosystem" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={<Map size={22} />} title="Discover Transportation">
              Find relevant transportation options more easily.
            </FeatureCard>
            <FeatureCard icon={<Route size={22} />} title="Route Awareness">
              Understand available routes and journey options.
            </FeatureCard>
            <FeatureCard icon={<Clock3 size={22} />} title="Journey Information">
              Get useful information before and during a journey.
            </FeatureCard>
            <FeatureCard icon={<ShieldCheck size={22} />} title="Pre-Booking">
              Where supported, reserve transportation ahead of time.
            </FeatureCard>
            <FeatureCard icon={<BusFront size={22} />} title="Charter & Rentals">
              Hire transportation for groups, events and organizations.
            </FeatureCard>
            <FeatureCard icon={<Users size={22} />} title="Driver Network">
              Connect transportation providers with passengers and opportunities.
            </FeatureCard>
            <FeatureCard icon={<Wallet size={22} />} title="Cashless Options">
              Support digital payment experiences where available.
            </FeatureCard>
            <FeatureCard icon={<Smartphone size={22} />} title="Connected Mobility">
              Bring passengers and transportation providers into one ecosystem.
            </FeatureCard>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-slate-500 dark:text-slate-500">
            Feature availability depends on the current DanfoOne service area and rollout. Some capabilities
            are introduced progressively.
          </p>
        </div>
      </section>

      {/* ── WHY DANFOONE ─────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading eyebrow="Why DanfoOne" title="Built Around How People Actually Move." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Designed for everyday transportation', 'Not special occasions — the daily reality of getting where you need to be.'],
              ['Built with Nigerian mobility realities in mind', 'Designed around how transportation actually works here, not imported assumptions.'],
              ['Connecting passengers and providers', 'One ecosystem where demand and supply finally meet.'],
              ['Technology that simplifies movement', 'Less guesswork, fewer unknowns, more confidence in every journey.'],
              ['Designed to scale beyond one city', 'Architecture and ambition built for growth across Nigeria.'],
            ].map(([title, body]) => (
              <div key={title} className="card p-6">
                <div className="mb-3 h-1.5 w-10 rounded-full bg-gold-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NIGERIAN MOBILITY ────────────────────────────── */}
      <section className="py-20">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge>Nigeria first</Badge>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Built for the Way Nigeria Moves.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                DanfoOne is being built around the realities of everyday Nigerian
                transportation — the routes, the rhythms, the people and the vehicles that
                keep the country moving.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                We believe the future of mobility here is connected: passengers, drivers
                and fleet operators working within one modern, reliable system.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <img
                src={IMG_LAGOS_DAY}
                alt="A yellow minibus moving through a busy Lagos street"
                loading="lazy"
                className="h-56 w-full rounded-3xl object-cover shadow-soft sm:h-full"
              />
              <img
                src={IMG_LAGOS_STREET}
                alt="Pedestrians walking alongside a vibrant yellow minibus on an urban Nigerian street"
                loading="lazy"
                className="h-56 w-full rounded-3xl object-cover shadow-soft sm:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── AUDIENCES + FAQ teaser ───────────────────────── */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading eyebrow="Who we serve" title="One Platform. Many Journeys." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Passengers', 'Simpler, smarter everyday movement.', '/how-it-works'],
              ['Drivers', 'Join the network and reach more passengers.', '/drivers'],
              ['Fleet Operators', 'Bring your vehicles into the ecosystem.', '/drivers'],
              ['Groups & Organizations', 'Rent a bus for your next event or journey.', '/bus-rentals'],
            ].map(([title, body, to]) => (
              <LinkButton to={to} variant="outline" size="md" className="h-auto justify-start p-5 text-left">
                <span>
                  <span className="block font-bold text-slate-900 dark:text-white">{title}</span>
                  <span className="mt-1 block text-xs font-medium text-slate-600 dark:text-slate-400">{body}</span>
                </span>
              </LinkButton>
            ))}
          </div>

          <div className="mx-auto mt-20 max-w-2xl">
            <SectionHeading eyebrow="Common questions" title="Quick Answers" />
            <div className="mt-10 space-y-3">
              <Accordion>
                <AccordionItem id="home-what" question="What is DanfoOne?">
                  DanfoOne is a Nigerian transportation technology company. Our mobile app
                  is the transportation product; this website is the company's public
                  home.
                </AccordionItem>
                <AccordionItem id="home-rent" question="Can I rent a bus through DanfoOne?">
                  Yes — DanfoOne supports group transportation and bus rental enquiries for
                  weddings, school trips, church programmes, corporate events and more.
                  Availability depends on the current service area and rollout.
                </AccordionItem>
              </Accordion>
              <div className="text-center">
                <LinkButton to="/faq" variant="ghost">
                  View all FAQs <ArrowRight size={14} />
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section className="py-20">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-500 px-8 py-16 text-center sm:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_80%_10%,rgba(255,212,41,0.25),transparent)]"
            />
            <h2 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to move smarter?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-blue-100">
              Get the DanfoOne app and make everyday transportation easier, smarter and
              more connected.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton to="/contact" variant="accent" size="lg">
                Download the App
              </LinkButton>
              <LinkButton to="/about" size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 hover:border-white/60">
                About DanfoOne
              </LinkButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
