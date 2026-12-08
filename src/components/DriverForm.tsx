import { Field, FormStatus, SubmitButton, requireFields, useFormSubmit } from './Forms';

const VEHICLE_TYPES = ['Danfo (yellow bus)', 'Minibus / Korope', 'Coaster bus', 'Tricycle / Keke', 'Taxi / Car', 'Other'];

export function DriverForm() {
  const { state, message, onSubmit } = useFormSubmit('/api/drivers/apply');

  return (
    <form
      onSubmit={(e) =>
        onSubmit(e, (d) =>
          requireFields(d, [
            ['fullName', 'full name'],
            ['phone', 'phone number'],
            ['location', 'location'],
            ['vehicleType', 'vehicle type'],
            ['experience', 'experience'],
          ])
        )
      }
      className="space-y-5"
      noValidate
    >
      <FormStatus state={state} message={message} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required>
          <input name="fullName" type="text" required className="field-input" placeholder="e.g. Chidi Okafor" autoComplete="name" />
        </Field>
        <Field label="Phone Number" required>
          <input name="phone" type="tel" required className="field-input" placeholder="e.g. 0803 000 0000" autoComplete="tel" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email">
          <input name="email" type="email" className="field-input" placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="Location (City / Area)" required>
          <input name="location" type="text" required className="field-input" placeholder="e.g. Lagos — Oshodi" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Vehicle Type" required>
          <select name="vehicleType" required className="field-input" defaultValue="">
            <option value="" disabled>
              Select vehicle type…
            </option>
            {VEHICLE_TYPES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Years of Driving Experience" required>
          <input name="experience" type="text" required className="field-input" placeholder="e.g. 5 years" />
        </Field>
      </div>
      <Field label="Additional Information">
        <textarea
          name="additionalInformation"
          rows={4}
          className="field-input resize-none"
          placeholder="Anything else we should know? (route familiarity, license class, availability…)"
        />
      </Field>
      <div className="flex justify-end">
        <SubmitButton state={state} label="Submit Application" />
      </div>
    </form>
  );
}
