import { Search, Mail } from 'lucide-react';
import { useState } from 'react';
import { LinkButton } from '@/components/Button';
import { PageHero, SectionHeading } from '@/components/Section';
import { Accordion, AccordionItem } from '@/components/Accordion';
import { usePageMeta } from '@/lib/usePageMeta';

const FAQS: { id: string; q: string; a: React.ReactNode }[] = [
  {
    id: 'what-is',
    q: 'What is DanfoOne?',
    a: (
      <p>
        DanfoOne is a Nigerian transportation technology company. Our mobile app is the
        transportation product, designed to make everyday transportation easier, smarter
        and more connected. This website is the company's official public home.
      </p>
    ),
  },
  {
    id: 'ride-hailing',
    q: 'Is DanfoOne a ride-hailing company?',
    a: (
      <p>
        DanfoOne is a transportation technology platform focused on connecting passengers
        with transportation options and providers — including buses and other everyday
        modes of movement. It is not a conventional ride-hailing service.
      </p>
    ),
  },
  {
    id: 'mobile',
    q: 'Is DanfoOne available on mobile?',
    a: <p>Yes — the DanfoOne mobile app is the primary way to use the DanfoOne experience.</p>,
  },
  {
    id: 'download',
    q: 'How do I download the DanfoOne app?',
    a: (
      <p>
        The app download links are being finalized. Availability depends on the current
        DanfoOne service area and rollout — check back soon or contact us for the latest
        information.
      </p>
    ),
  },
  {
    id: 'prebook',
    q: 'Can I pre-book transportation?',
    a: (
      <p>
        Pre-booking is supported where available. Availability depends on the current
        DanfoOne service area and rollout.
      </p>
    ),
  },
  {
    id: 'rent-bus',
    q: 'Can I rent a bus through DanfoOne?',
    a: (
      <p>
        Yes. DanfoOne supports group transportation and bus rental enquiries for weddings,
        funerals, school trips, church programmes, corporate events, conferences and other
        group journeys. Visit the Bus Rentals page to submit a request. Availability
        depends on the current DanfoOne service area and rollout.
      </p>
    ),
  },
  {
    id: 'driver',
    q: 'How can I become a driver?',
    a: (
      <p>
        Visit the For Drivers page and complete the driver application form. Our team
        reviews every application and will reach out with next steps.
      </p>
    ),
  },
  {
    id: 'fleet',
    q: 'Can fleet operators join?',
    a: (
      <p>
        Yes. DanfoOne is designed to support the connection between fleet operators and
        transportation demand. Use the driver application form or the contact page and
        mention that you operate a fleet.
      </p>
    ),
  },
  {
    id: 'cashless',
    q: 'Does DanfoOne support cashless payments?',
    a: (
      <p>
        DanfoOne supports digital payment experiences where available. Availability
        depends on the current DanfoOne service area and rollout.
      </p>
    ),
  },
  {
    id: 'tracking',
    q: 'Does DanfoOne track vehicles?',
    a: (
      <p>
        Journey tracking is supported where available. Availability depends on the current
        DanfoOne service area and rollout.
      </p>
    ),
  },
  {
    id: 'where',
    q: 'Where is DanfoOne available?',
    a: (
      <p>
        DanfoOne is currently rolling out across select areas. Availability depends on the
        current DanfoOne service area and rollout.
      </p>
    ),
  },
  {
    id: 'contact',
    q: 'How can I contact DanfoOne?',
    a: (
      <p>
        Use the contact form on our Contact page and choose the category that best fits
        your enquiry — general, drivers, fleet, bus rentals, partnership or support. Our
        team typically responds within 2–3 business days.
      </p>
    ),
  },
];

export function FaqPage() {
  usePageMeta(
    'FAQ — DanfoOne Frequently Asked Questions',
    'Answers to common questions about DanfoOne, the DanfoOne app, drivers, bus rentals, partnerships and availability.'
  );

  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? FAQS.filter((f) => f.q.toLowerCase().includes(normalized) || stripTags(f.a).includes(normalized))
    : FAQS;

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Everything you need to know about DanfoOne, in plain language."
      />

      <section className="py-16">
        <div className="container-site">
          <div className="relative mx-auto max-w-xl">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions…"
              aria-label="Search frequently asked questions"
              className="field-input pl-11"
            />
          </div>

          <div className="mx-auto mt-10 max-w-2xl space-y-3">
            {filtered.length === 0 ? (
              <div className="card flex flex-col items-center p-10 text-center">
                <p className="font-bold text-slate-900 dark:text-white">No matching questions</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Try a different keyword, or contact us directly — we're happy to help.
                </p>
                <LinkButton to="/contact" variant="outline" className="mt-6">
                  Ask Us Directly
                </LinkButton>
              </div>
            ) : (
              <Accordion>
                {filtered.map((f) => (
                  <AccordionItem key={f.id} id={f.id} question={f.q}>
                    {f.a}
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>

          <div className="mx-auto mt-16 max-w-xl text-center">
            <SectionHeading title="Still have a question?" />
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              We're happy to help with anything the FAQs don't cover.
            </p>
            <LinkButton to="/contact" className="mt-6">
              <Mail size={16} /> Contact DanfoOne
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}

function stripTags(node: React.ReactNode): string {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(stripTags).join(' ');
  if (node && typeof node === 'object' && 'props' in node) {
    const props = node.props as { children?: React.ReactNode };
    return stripTags(props.children);
  }
  return '';
}
