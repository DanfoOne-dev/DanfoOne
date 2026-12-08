import { useState } from 'react';
import { Send } from 'lucide-react';
import { Field, FormStatus, SubmitButton, requireFields, useFormSubmit } from '@/components/Forms';
import { usePageMeta } from '@/lib/usePageMeta';

const CATEGORIES = [
  'General enquiry',
  'Driver enquiry',
  'Fleet enquiry',
  'Bus rental',
  'Partnership',
  'Support',
  'Other',
];

export function ContactPage() {
  usePageMeta(
    'Contact DanfoOne — General, Drivers, Fleet, Rentals & Partnerships',
    'Get in touch with DanfoOne. Send a general enquiry, driver application question, fleet enquiry, bus rental request or partnership proposal.'
  );

  const { state, message, onSubmit } = useFormSubmit('/api/contact');

  return (
    <>
      <section className="bg-gradient-to-b from-slate-50 to-white pt-32 pb-16 dark:from-ink-800 dark:to-ink-900">
        <div className="container-site max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Get in Touch.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Questions, feedback, partnerships or support — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site">
          <div className="mx-auto max-w-2xl">
            <div className="card p-6 sm:p-10">
              <form
                onSubmit={(e) =>
                  onSubmit(e, (d) =>
                    requireFields(d, [
                      ['name', 'full name'],
                      ['email', 'email'],
                      ['subject', 'subject'],
                      ['message', 'message'],
                    ])
                  )
                }
                className="space-y-5"
                noValidate
              >
                <FormStatus state={state} message={message} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" required>
                    <input name="name" type="text" required className="field-input" placeholder="e.g. Stephen Adeyemi" autoComplete="name" />
                  </Field>
                  <Field label="Email" required>
                    <input name="email" type="email" required className="field-input" placeholder="you@example.com" autoComplete="email" />
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Phone">
                    <input name="phone" type="tel" className="field-input" placeholder="e.g. 0803 000 0000" autoComplete="tel" />
                  </Field>
                  <Field label="Category">
                    <select name="category" className="field-input" defaultValue={CATEGORIES[0]}>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Subject" required>
                  <input name="subject" type="text" required className="field-input" placeholder="What is this about?" />
                </Field>
                <Field label="Message" required>
                  <textarea name="message" required rows={5} className="field-input resize-none" placeholder="Tell us more…" />
                </Field>
                <div className="flex justify-end">
                  <SubmitButton state={state} label="Send Message" />
                </div>
                <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-500">
                  <Send size={12} /> We usually respond within 2–3 business days.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
