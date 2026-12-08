import { Field, FormStatus, SubmitButton, requireFields, useFormSubmit } from './Forms';

export const EVENT_TYPES = [
  'Wedding',
  'Funeral',
  'School trip',
  'Church programme',
  'Corporate event',
  'Conference',
  'Family outing',
  'Group journey',
  'Business activity',
  'Other',
];

export function RentalForm({ onSuccess }: { onSuccess?: () => void }) {
  const { state, message, onSubmit } = useFormSubmit('/api/rentals/request', onSuccess);

  return (
    <form
      onSubmit={(e) =>
        onSubmit(e, (d) =>
          requireFields(d, [
            ['fullName', 'full name'],
            ['email', 'email'],
            ['phone', 'phone number'],
            ['eventType', 'event type'],
            ['passengerCount', 'passenger count'],
            ['pickupLocation', 'pickup location'],
            ['destination', 'destination'],
            ['date', 'date'],
          ])
        )
      }
      className="space-y-5"
      noValidate
    >
      <FormStatus state={state} message={message} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required>
          <input name="fullName" type="text" required className="field-input" placeholder="e.g. Amara Nwosu" autoComplete="name" />
        </Field>
        <Field label="Email" required>
          <input name="email" type="email" required className="field-input" placeholder="you@example.com" autoComplete="email" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" required>
          <input name="phone" type="tel" required className="field-input" placeholder="e.g. 0803 000 0000" autoComplete="tel" />
        </Field>
        <Field label="Organization (optional)">
          <input name="organization" type="text" className="field-input" placeholder="e.g. Grace Springs Church" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Event Type" required>
          <select name="eventType" required className="field-input" defaultValue="">
            <option value="" disabled>
              Select event type…
            </option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Number of Passengers" required>
          <input name="passengerCount" type="number" min={1} required className="field-input" placeholder="e.g. 40" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Pickup Location" required>
          <input name="pickupLocation" type="text" required className="field-input" placeholder="e.g. Ikeja, Lagos" />
        </Field>
        <Field label="Destination" required>
          <input name="destination" type="text" required className="field-input" placeholder="e.g. Ibadan, Oyo" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Date" required>
          <input name="date" type="date" required className="field-input" />
        </Field>
        <Field label="Preferred Time">
          <input name="preferredTime" type="time" className="field-input" />
        </Field>
      </div>
      <Field label="Additional Information">
        <textarea
          name="additionalInformation"
          rows={4}
          className="field-input resize-none"
          placeholder="Anything else that helps us serve you — number of buses, luggage, return trip…"
        />
      </Field>
      <div className="flex justify-end">
        <SubmitButton state={state} label="Request a Bus" />
      </div>
    </form>
  );
}
