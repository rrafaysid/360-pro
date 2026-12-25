import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { contactFormSchema, type ContactFormValues } from '@shared/schemas/forms';
import { sendFormEmail, type EmailSendResult } from '@/lib/emailjs';
import { Button } from '@/components/ui/Button';
import { ConsentCheckbox, FieldWrapper, FormStatusBanner, inputBaseClass } from './FormField';

export function ContactForm() {
  const [status, setStatus] = useState<EmailSendResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      topic: 'General inquiry',
      message: '',
      honeypot: '',
      consent: false,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (values.honeypot) return;
    const result = await sendFormEmail('contact', {
      name: values.name,
      phone: values.phone,
      email: values.email,
      topic: values.topic,
      message: values.message,
    });
    setStatus(result);
    if (result.ok) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ct-company">Company</label>
        <input id="ct-company" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldWrapper id="ct-name" label="Your Name" required error={errors.name?.message}>
          <input
            id="ct-name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            {...register('name')}
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper id="ct-phone" label="Phone Number" required error={errors.phone?.message}>
          <input
            id="ct-phone"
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
        <FieldWrapper id="ct-email" label="Email Address" required error={errors.email?.message}>
          <input
            id="ct-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register('email')}
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper id="ct-topic" label="Topic" required error={errors.topic?.message}>
          <select id="ct-topic" {...register('topic')} className={inputBaseClass}>
            <option value="General inquiry">General inquiry</option>
            <option value="Service availability">Service availability</option>
            <option value="Property management / commercial">
              Property management / commercial
            </option>
            <option value="Documentation / insurance questions">
              Documentation / insurance questions
            </option>
            <option value="Other">Other</option>
          </select>
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="ct-message"
        label="Message"
        required
        hint="Do not include sensitive medical details or payment information."
        error={errors.message?.message}
      >
        <textarea
          id="ct-message"
          rows={4}
          placeholder="How can our team help?"
          {...register('message')}
          className={`${inputBaseClass} min-h-[110px] resize-y`}
        />
      </FieldWrapper>

      <ConsentCheckbox
        id="ct-consent"
        error={errors.consent?.message}
        registerProps={register('consent')}
      />

      <FormStatusBanner status={status} />

      <Button type="submit" variant="teal" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Sending message...' : 'Send Message'}
      </Button>
    </form>
  );
}
