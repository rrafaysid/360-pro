import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { emergencyFormSchema, type EmergencyFormValues } from '@shared/schemas/forms';
import { sendFormEmail, type EmailSendResult } from '@/lib/emailjs';
import { Button } from '@/components/ui/Button';
import { ConsentCheckbox, FieldWrapper, FormStatusBanner, inputBaseClass } from './FormField';

export function EmergencyForm() {
  const [status, setStatus] = useState<EmailSendResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmergencyFormValues>({
    resolver: zodResolver(emergencyFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      location: '',
      description: '',
      honeypot: '',
      consent: false,
    },
  });

  const onSubmit = async (values: EmergencyFormValues) => {
    if (values.honeypot) return;
    const result = await sendFormEmail('emergency', {
      name: values.name,
      phone: values.phone,
      location: values.location,
      description: values.description,
    });
    setStatus(result);
    if (result.ok) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="em-company">Company</label>
        <input id="em-company" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldWrapper id="em-name" label="Your Name" required error={errors.name?.message}>
          <input
            id="em-name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            {...register('name')}
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper
          id="em-phone"
          label="Best Callback Number"
          required
          error={errors.phone?.message}
        >
          <input
            id="em-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(754) 555-0199"
            {...register('phone')}
            className={inputBaseClass}
          />
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="em-location"
        label="Property Location (City & State / Area)"
        required
        error={errors.location?.message}
      >
        <input
          id="em-location"
          type="text"
          placeholder="City, State"
          {...register('location')}
          className={inputBaseClass}
        />
      </FieldWrapper>

      <FieldWrapper
        id="em-desc"
        label="Brief Situation Summary"
        required
        hint="Flagged URGENT for 24/7 dispatch. Do not include sensitive medical details or payment information."
        error={errors.description?.message}
      >
        <textarea
          id="em-desc"
          rows={3}
          placeholder="Describe what happened and whether authorities have cleared the scene..."
          {...register('description')}
          className={`${inputBaseClass} min-h-[96px] resize-y`}
        />
      </FieldWrapper>

      <ConsentCheckbox
        id="em-consent"
        error={errors.consent?.message}
        registerProps={register('consent')}
      />

      <FormStatusBanner status={status} />

      <Button
        type="submit"
        variant="primary-red"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? 'Sending URGENT notice...' : 'Send URGENT Dispatch Request'}
      </Button>
    </form>
  );
}
