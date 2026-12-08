import { Field, FormStatus, SubmitButton, requireFields, useFormSubmit } from './Forms';

const PARTNERSHIP_TYPES = [
  'Transport company',
  'Fleet operator',
  'Business / Corporate',
  'Event planner',
  'Government / Agency',
  'Strategic partner',
  'Other',
];

export function PartnershipForm() {
  const { state, message, onSubmit } = useFormSubmit('/api/partnerships/request');

  return (
    <form
      onSubmit={(e) =>
        onSubmit(e, (d) =>
          requireFields(d, [
            ['organizationName', 'organization name'],
            ['contactName', 'contact name'],
            ['email', 'email'],
            ['partnershipType', 'partnership type'],
            ['message', 'message'],
          ])
        )
      }
      className="space-y-5"
      noValidate
    >
      <FormStatus state={state} message={message} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Organization Name" required>
          <input name="organizationName" type="text" required className="field-input" placeholder="e.g. Lagos Unity Transport Ltd" />
        </Field>
        <Field label="Contact Person" required>
          <input name="contactName" type="text" required className="field-input" placeholder="Full name" autoComplete="name" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" required>
          <input name="email" type="email" required className="field-input" placeholder="you@company.com" autoComplete="email" />
        </Field>
        <Field label="Phone">
          <input name="phone" type="tel" className="field-input" placeholder="e.g. 0803 000 0000" autoComplete="tel" />
        </Field>
      </div>
      <Field label="Partnership Type" required>
        <select name="partnershipType" required className="field-input" defaultValue="">
          <option value="" disabled>
            Select partnership type…
          </option>
          {PARTNERSHIP_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Tell Us About Your Proposal" required>
        <textarea
          name="message"
          rows={5}
          required
          className="field-input resize-none"
          placeholder="What kind of partnership do you have in mind? Fleet size, routes, goals…"
        />
      </Field>
      <div className="flex justify-end">
        <SubmitButton state={state} label="Send Proposal" />
      </div>
    </form>
  );
}
