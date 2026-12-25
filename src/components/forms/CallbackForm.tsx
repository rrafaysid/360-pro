import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { callbackFormSchema, type CallbackFormValues } from '@shared/schemas/forms';
import { sendFormEmail, type EmailSendResult } from '@/lib/emailjs';
import { Button } from '@/components/ui/Button';
import { ConsentCheckbox, FieldWrapper, FormStatusBanner, inputBaseClass } from './FormField';

export function CallbackForm() {
  const [status, setStatus] = useState<EmailSendResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      bestTime: 'Immediately (24/7)',
      note: '',
      honeypot: '',
      consent: false,
    },
  });

  const onSubmit = async (values: CallbackFormValues) => {
    if (values.honeypot) return;
    const result = await sendFormEmail('callback', {
      name: values.name,
      phone: values.phone,
      best_time: values.bestTime,
      note: values.note || 'None provided',
    });
    setStatus(result);
    if (result.ok) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="cb-company">Company</label>
        <input id="cb-company" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <FieldWrapper id="cb-name" label="Your Name" required error={errors.name?.message}>
        <input
          id="cb-name"
          type="text"
          autoComplete="name"
          placeholder="Full name"
          {...register('name')}
          className={inputBaseClass}
        />
      </FieldWrapper>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldWrapper id="cb-phone" label="Phone Number" required error={errors.phone?.message}>
          <input
            id="cb-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(754) 555-0199"
            {...register('phone')}
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper id="cb-time" label="Best Time to Call" required error={errors.bestTime?.message}>
          <select id="cb-time" {...register('bestTime')} className={inputBaseClass}>
            <option value="Immediately (24/7)">Immediately (24/7)</option>
            <option value="Morning (8am–12pm)">Morning (8am–12pm)</option>
            <option value="Afternoon (12pm–5pm)">Afternoon (12pm–5pm)</option>
            <option value="Evening (5pm–9pm)">Evening (5pm–9pm)</option>
          </select>
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="cb-note"
        label="Brief Note (Optional)"
        hint="Share the city or general type of help needed—no medical or payment details."
        error={errors.note?.message}
      >
        <textarea
          id="cb-note"
          rows={3}
          placeholder="Briefly let us know how we can assist..."
          {...register('note')}
          className={`${inputBaseClass} min-h-[92px] resize-y`}
        />
      </FieldWrapper>

      <ConsentCheckbox
        id="cb-consent"
        error={errors.consent?.message}
        registerProps={register('consent')}
      />

      <FormStatusBanner status={status} />

      <Button type="submit" variant="teal" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Sending request...' : 'Request a Callback'}
      </Button>
    </form>
  );
}
