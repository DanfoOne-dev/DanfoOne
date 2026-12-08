import { Target, Eye, HeartHandshake } from 'lucide-react';
import { LinkButton } from '@/components/Button';
import { PageHero, SectionHeading } from '@/components/Section';
import { usePageMeta } from '@/lib/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About DanfoOne — A Nigerian Transportation Technology Company',
    'Learn about DanfoOne: our mission to make everyday transportation easier, smarter and more connected, and our vision for a connected transportation ecosystem.'
  );

  return (
    <>
      <PageHero
        title="We're Building the Connective Tissue of Nigerian Mobility."
        description="DanfoOne is a Nigerian transportation technology company. Our mobile app is the transportation product — this is the company behind it."
      />

      <section className="py-20">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500 dark:bg-brand-500/15 dark:text-brand-300">
                <Target size={22} />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Make everyday transportation easier, smarter and more connected.
              </p>
            </div>
            <div className="card p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-600 dark:text-gold-300">
                <Eye size={22} />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Build a more connected transportation ecosystem — where passengers,
                drivers and fleet operators move in sync.
              </p>
            </div>
            <div className="card p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500 dark:bg-brand-500/15 dark:text-brand-300">
                <HeartHandshake size={22} />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">What We Believe</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Transportation technology should solve real problems rather than simply
                look impressive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-ink-850">
        <div className="container-site">
          <SectionHeading eyebrow="Who we are" title="Transportation, Taken Seriously." />
          <div className="mx-auto mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              DanfoOne exists because everyday transportation deserves better tools. Millions
              of Nigerians move every day — to work, to school, to market, to church, to
              family — and the systems around that movement are often fragmented and
              uncertain.
            </p>
            <p>
              We are building technology that connects the dots: between passengers looking
              for a way to move, and the drivers and fleet operators who move them. The
              DanfoOne mobile app is where that experience lives; this website is where the
              company introduces itself, answers questions and welcomes partners.
            </p>
            <p>
              We start with real problems, build carefully, and grow deliberately.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Want to work with us?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-400">
            Whether you drive, own a fleet, or move people for a living — there's a place
            for you in the network.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton to="/drivers" size="lg">
              Become a DanfoOne Driver
            </LinkButton>
            <LinkButton to="/contact" size="lg" variant="outline">
              Contact Us
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
