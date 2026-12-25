import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { quoteFormSchema, type QuoteFormValues } from '@shared/schemas/forms';
import { additionalRestorationServices } from '@/content/credentials';
import { visibleServices } from '@/content/services';
import { sendFormEmail, type EmailSendResult } from '@/lib/emailjs';
import { Button } from '@/components/ui/Button';
import { ConsentCheckbox, FieldWrapper, FormStatusBanner, inputBaseClass } from './FormField';

export function QuoteForm({ defaultServiceSlug }: { defaultServiceSlug?: string }) {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service') ?? defaultServiceSlug ?? '';
  const [status, setStatus] = useState<EmailSendResult | null>(null);

  const allValidSlugs = new Set([
    ...visibleServices.map((s) => s.slug),
    ...additionalRestorationServices.map((s) => s.slug),
    'other',
  ]);

  const initialService = allValidSlugs.has(queryService)
    ? queryService
    : visibleServices[0]?.slug ?? 'biohazard-cleanup';

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: initialService,
      urgency: 'Within 24 hours',
      location: '',
      propertyType: 'Single-family residence',
      details: '',
      honeypot: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (queryService && allValidSlugs.has(queryService)) {
      setValue('service', queryService);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryService]);

  const onSubmit = async (values: QuoteFormValues) => {
    if (values.honeypot) return;
    const result = await sendFormEmail('quote', {
      name: values.name,
      phone: values.phone,
      email: values.email,
      service: values.service,
      urgency: values.urgency,
      location: values.location,
      property_type: values.propertyType,
      details: values.details,
    });
    setStatus(result);
    if (result.ok) {
      reset({ ...values, details: '', consent: false });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="qf-company">Company</label>
        <input id="qf-company" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldWrapper id="qf-name" label="Full Name" required error={errors.name?.message}>
          <input
            id="qf-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            {...register('name')}
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper id="qf-phone" label="Phone Number" required error={errors.phone?.message}>
          <input
            id="qf-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(754) 555-0199"
            {...register('phone')}
            className={inputBaseClass}
          />
        </FieldWrapper>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldWrapper id="qf-email" label="Email Address" required error={errors.email?.message}>
          <input
            id="qf-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register('email')}
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper
          id="qf-location"
          label="Location (City / State / Country)"
          required
          error={errors.location?.message}
        >
          <input
            id="qf-location"
            type="text"
            placeholder="City, State (or Country)"
            {...register('location')}
            className={inputBaseClass}
          />
        </FieldWrapper>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <FieldWrapper id="qf-service" label="Service Needed" required error={errors.service?.message}>
          <select id="qf-service" {...register('service')} className={inputBaseClass}>
            <optgroup label="Biohazard & Trauma">
              {visibleServices
                .filter((s) => s.group === 'biohazard-trauma')
                .map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Cleanup & Decontamination">
              {visibleServices
                .filter((s) => s.group === 'cleanup-decontamination')
                .map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Additional IICRC Restoration">
              {additionalRestorationServices.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="General">
              <option value="other">Other / Not Sure</option>
            </optgroup>
          </select>
        </FieldWrapper>

        <FieldWrapper id="qf-urgency" label="Urgency" required error={errors.urgency?.message}>
          <select id="qf-urgency" {...register('urgency')} className={inputBaseClass}>
            <option value="Emergency now">Emergency now</option>
            <option value="Within 24 hours">Within 24 hours</option>
            <option value="This week">This week</option>
            <option value="Planning ahead">Planning ahead</option>
          </select>
        </FieldWrapper>

        <FieldWrapper
          id="qf-property"
          label="Property Type"
          required
          error={errors.propertyType?.message}
        >
          <select id="qf-property" {...register('propertyType')} className={inputBaseClass}>
            <option value="Single-family residence">Single-family residence</option>
            <option value="Apartment / multi-family">Apartment / multi-family</option>
            <option value="Commercial / office">Commercial / office</option>
            <option value="Industrial / facility">Industrial / facility</option>
            <option value="Healthcare / institutional">Healthcare / institutional</option>
            <option value="Vehicle / other">Vehicle / other</option>
          </select>
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="qf-details"
        label="Situation Details"
        required
        hint="Every situation is different—share affected rooms or materials so we can prepare an accurate scope. Do not include sensitive medical or payment details."
        error={errors.details?.message}
      >
        <textarea
          id="qf-details"
          rows={4}
          placeholder="Tell us about the affected area, property access, or timeline..."
          {...register('details')}
          className={`${inputBaseClass} min-h-[110px] resize-y`}
        />
      </FieldWrapper>

      <ConsentCheckbox
        id="qf-consent"
        error={errors.consent?.message}
        registerProps={register('consent')}
      />

      <FormStatusBanner status={status} />

      <Button type="submit" variant="teal" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Submitting quote request...' : 'Request Scope & Quote'}
      </Button>
    </form>
  );
}
