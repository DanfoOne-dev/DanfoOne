import { FormEvent, ReactNode, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { SubmitState, submitForm } from '@/lib/api';
import { Button } from './Button';

export function Field({
  label,
  children,
  required,
}: {
  label: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label className="field-label">
        {label}
        {required && <span className="ml-0.5 text-gold-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export function FormStatus({ state, message }: { state: SubmitState; message?: string }) {
  if (state === 'success') {
    return (
      <div
        role="status"
        className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
      >
        <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
        {message ?? 'Submitted successfully.'}
      </div>
    );
  }
  if (state === 'error') {
    return (
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
      >
        <AlertCircle size={18} className="mt-0.5 shrink-0" />
        {message ?? 'Something went wrong. Please try again.'}
      </div>
    );
  }
  return null;
}

export function SubmitButton({ state, label }: { state: SubmitState; label: string }) {
  return (
    <Button type="submit" variant="primary" size="lg" disabled={state === 'submitting'} className="w-full sm:w-auto">
      {state === 'submitting' ? (
        <>
          <Loader2 size={18} className="animate-spin" /> Sending…
        </>
      ) : (
        label
      )}
    </Button>
  );
}

export function useFormSubmit(endpoint: string, onSuccess?: () => void) {
  const [state, setState] = useState<SubmitState>('idle');
  const [message, setMessage] = useState<string | undefined>(undefined);

  const onSubmit = async (e: FormEvent<HTMLFormElement>, validate: (d: Record<string, string>) => string | null) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const validationError = validate(data);
    if (validationError) {
      setState('error');
      setMessage(validationError);
      return;
    }

    setState('submitting');
    const result = await submitForm(endpoint, data);
    if (result.ok) {
      setState('success');
      setMessage(result.message ?? 'Submitted successfully.');
      onSuccess?.();
      form.reset();
    } else {
      setState('error');
      setMessage(result.message);
    }
  };

  return { state, message, onSubmit };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function requireFields(data: Record<string, string>, fields: [keyof typeof data, string][]): string | null {
  for (const [key, label] of fields) {
    if (!data[key] || !data[key].trim()) return `Please fill in your ${label}.`;
  }
  if ('email' in data && data.email && !EMAIL_RE.test(data.email)) return 'Please enter a valid email address.';
  return null;
}
