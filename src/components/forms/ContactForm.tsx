import { useEffect, useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from 'react-icons/hi2';
import {
  budgetRangeOptions,
  CONTACT_ERROR_MESSAGE,
  CONTACT_SUCCESS_MESSAGE,
  contactFormSchema,
  serviceInterestOptions,
  timelineOptions,
} from '../../lib/validation';
import { siteConfig } from '../../data/site';

type FormFields = {
  name: string;
  email: string;
  company: string;
  serviceInterest: (typeof serviceInterestOptions)[number];
  budgetRange: '' | (typeof budgetRangeOptions)[number];
  timeline: '' | (typeof timelineOptions)[number];
  message: string;
  consent: boolean;
  websiteHoneypot: string;
};

export default function ContactForm() {
  const baseId = useId();
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      name: '',
      email: '',
      company: '',
      serviceInterest: serviceInterestOptions[0],
      budgetRange: '',
      timeline: '',
      message: '',
      consent: false,
      websiteHoneypot: '',
    },
    mode: 'onSubmit',
  });

  useEffect(() => {
    setHydrated(true);
    const params = new URLSearchParams(window.location.search);
    const topic = params.get('topic');
    if (topic) {
      const matched = serviceInterestOptions.find((opt) =>
        opt.toLowerCase().includes(topic.toLowerCase())
      );
      if (matched) setValue('serviceInterest', matched);
    }
  }, [setValue]);

  const onSubmit = async (values: FormFields) => {
    if (status === 'submitting') return;
    clearErrors();
    setStatusMessage('');

    const payload = {
      name: values.name,
      email: values.email,
      company: values.company || '',
      serviceInterest: values.serviceInterest,
      budgetRange: values.budgetRange || undefined,
      timeline: values.timeline || undefined,
      message: values.message,
      consent: values.consent,
      websiteHoneypot: values.websiteHoneypot || '',
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormFields | undefined;
        if (key && key !== 'websiteHoneypot') {
          setError(key, { type: 'manual', message: issue.message });
        }
      }
      setStatus('error');
      setStatusMessage(CONTACT_ERROR_MESSAGE);
      return;
    }

    setStatus('submitting');

    try {
      const endpoint = import.meta.env.PUBLIC_CONTACT_ENDPOINT as string | undefined;

      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...parsed.data,
            sourceUrl: window.location.href,
          }),
        });

        const data = (await response.json().catch(() => ({}))) as {
          message?: string;
          fieldErrors?: Record<string, string>;
        };

        if (!response.ok) {
          if (data.fieldErrors) {
            for (const [k, msg] of Object.entries(data.fieldErrors)) {
              if (k in values) {
                setError(k as keyof FormFields, { type: 'server', message: msg });
              }
            }
          }
          setStatus('error');
          setStatusMessage(data.message ?? CONTACT_ERROR_MESSAGE);
          return;
        }

        setStatus('success');
        setStatusMessage(data.message ?? CONTACT_SUCCESS_MESSAGE);
      } else {
        // Local UI testing mode until Firebase Functions + Resend backend is configured
        await new Promise((resolve) => window.setTimeout(resolve, 300));
        setStatus('success');
        setStatusMessage(
          `${CONTACT_SUCCESS_MESSAGE} (Local preview mode — connect Firebase Functions & Resend before live launch, or email ${siteConfig.contact.email}.)`
        );
      }

      reset({
        name: '',
        email: '',
        company: '',
        serviceInterest: serviceInterestOptions[0],
        budgetRange: '',
        timeline: '',
        message: '',
        consent: false,
        websiteHoneypot: '',
      });
    } catch {
      setStatus('error');
      setStatusMessage(
        `We couldn't submit your enquiry right now. Please try again or email ${siteConfig.contact.email} directly.`
      );
    }
  };

  const submitting = isSubmitting || status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      data-hydrated={hydrated ? 'true' : 'false'}
      className="card-surface space-y-5 p-6 sm:p-8"
    >
      {/* Hidden honeypot for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${baseId}-website`}>Leave this field blank</label>
        <input
          id={`${baseId}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('websiteHoneypot')}
        />
      </div>

      {status === 'success' && statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-lg border border-success-token/30 bg-success-soft p-4 text-sm text-success-ink"
        >
          <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success-token" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      )}

      {status === 'error' && statusMessage && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-lg border border-error-token/30 bg-error-soft p-4 text-sm text-error-ink"
        >
          <HiOutlineExclamationCircle className="mt-0.5 h-5 w-5 shrink-0 text-error-token" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-name`} className="mb-1.5 block text-sm font-semibold text-navy">
            Name <span className="text-error-token">*</span>
          </label>
          <input
            id={`${baseId}-name`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
            className="input-field"
            {...register('name')}
          />
          {errors.name && (
            <p id={`${baseId}-name-err`} className="mt-1.5 text-xs font-medium text-error-token">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${baseId}-email`} className="mb-1.5 block text-sm font-semibold text-navy">
            Work email <span className="text-error-token">*</span>
          </label>
          <input
            id={`${baseId}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
            className="input-field"
            {...register('email')}
          />
          {errors.email && (
            <p id={`${baseId}-email-err`} className="mt-1.5 text-xs font-medium text-error-token">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-company`} className="mb-1.5 block text-sm font-semibold text-navy">
            Company <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <input
            id={`${baseId}-company`}
            type="text"
            autoComplete="organization"
            placeholder="Your organization"
            className="input-field"
            {...register('company')}
          />
        </div>

        <div>
          <label htmlFor={`${baseId}-interest`} className="mb-1.5 block text-sm font-semibold text-navy">
            Area of interest <span className="text-error-token">*</span>
          </label>
          <select
            id={`${baseId}-interest`}
            aria-invalid={Boolean(errors.serviceInterest)}
            className="input-field"
            {...register('serviceInterest')}
          >
            {serviceInterestOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-budget`} className="mb-1.5 block text-sm font-semibold text-navy">
            Budget range <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <select id={`${baseId}-budget`} className="input-field" {...register('budgetRange')}>
            <option value="">Select a range</option>
            {budgetRangeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${baseId}-timeline`} className="mb-1.5 block text-sm font-semibold text-navy">
            Timeline <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <select id={`${baseId}-timeline`} className="input-field" {...register('timeline')}>
            <option value="">Select a timeframe</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${baseId}-message`} className="mb-1.5 block text-sm font-semibold text-navy">
          Project challenge <span className="text-error-token">*</span>
        </label>
        <textarea
          id={`${baseId}-message`}
          placeholder="Describe what you want to build, improve, or solve..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
          className="input-field input-textarea"
          {...register('message')}
        />
        {errors.message && (
          <p id={`${baseId}-message-err`} className="mt-1.5 text-xs font-medium text-error-token">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-body">
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${baseId}-consent-err` : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-token text-primary-hover focus:ring-primary"
            {...register('consent')}
          />
          <span>
            I acknowledge that APVR Infotech will use these details solely to respond to my enquiry in line with the{' '}
            <a href="/privacy-policy" className="font-semibold text-primary-hover underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${baseId}-consent-err`} className="mt-1.5 text-xs font-medium text-error-token">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button type="submit" disabled={submitting} className="btn-primary group w-full sm:w-auto">
          <span>{submitting ? 'Submitting...' : 'Submit Project Enquiry'}</span>
          {!submitting && (
            <HiOutlineArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </form>
  );
}
