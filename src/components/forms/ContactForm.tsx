import { useEffect, useId, useState, type FormEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from 'react-icons/hi2';
import { contactFormSchema, serviceInterestOptions } from '../../lib/validation';
import { siteConfig } from '../../data/site';
import { MOTION_EASE_CONTROL } from '../motion/motionConfig';
import FoldSend from '../ui/FoldSend';

type FieldErrors = Partial<Record<'name' | 'email' | 'company' | 'serviceInterest' | 'message' | 'consent', string>>;

export default function ContactForm() {
  const baseId = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] = useState<string>(serviceInterestOptions[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [hydrated, setHydrated] = useState(false);

  const [sendTrigger, setSendTrigger] = useState(0);
  const [foldOutcome, setFoldOutcome] = useState<'pending' | 'sent' | 'failed'>('pending');

  useEffect(() => {
    setHydrated(true);
    const params = new URLSearchParams(window.location.search);
    const topic = params.get('topic');
    if (topic) {
      const matched = serviceInterestOptions.find((opt) =>
        opt.toLowerCase().includes(topic.toLowerCase())
      );
      if (matched) setServiceInterest(matched);
    }
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    setErrors({});
    setStatusMessage('');

    if (websiteHoneypot.trim().length > 0) {
      setStatus('error');
      setStatusMessage('Submission blocked by spam protection. Please refresh and try again.');
      return;
    }

    const parsed = contactFormSchema.safeParse({
      name,
      email,
      company,
      serviceInterest,
      message,
      consent,
      websiteHoneypot,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields below before submitting.');
      return;
    }

    setStatus('submitting');
    setFoldOutcome('pending');
    setSendTrigger((c) => c + 1);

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

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
      } else {
        // Local UI testing mode until Firebase Functions / Resend endpoint is connected
        await new Promise((resolve) => window.setTimeout(resolve, 480));
      }

      setFoldOutcome('sent');
      setStatus('success');
      setStatusMessage(
        endpoint
          ? 'Thank you! Your project enquiry has been received. Our team will respond within one business day.'
          : `Enquiry validated in local preview mode. For immediate assistance before backend deployment, email ${siteConfig.contact.email}.`
      );
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      setConsent(false);
    } catch {
      setFoldOutcome('failed');
      setStatus('error');
      setStatusMessage(
        `We could not submit your enquiry right now. Please try again or email ${siteConfig.contact.email} directly.`
      );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <form
        onSubmit={handleSubmit}
        noValidate
        data-hydrated={hydrated ? 'true' : 'false'}
        className="space-y-5 rounded-xl border border-navy/15 bg-white p-6 sm:p-8"
      >
        {/* Hidden Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-website`}>Leave this field blank</label>
          <input
            id={`${baseId}-website`}
            name="websiteHoneypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHoneypot}
            onChange={(e) => setWebsiteHoneypot(e.target.value)}
          />
        </div>

        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div
              key="form-success"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: MOTION_EASE_CONTROL }}
              className="flex items-start gap-3 rounded-xl border border-success-token/30 bg-success-soft p-4 text-sm text-success-ink"
            >
              <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success-token" aria-hidden="true" />
              <p>{statusMessage}</p>
            </motion.div>
          )}

          {status === 'error' && statusMessage && (
            <motion.div
              key="form-error"
              role="alert"
              aria-live="assertive"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease: MOTION_EASE_CONTROL }}
              className="flex items-start gap-3 rounded-xl border border-error-token/30 bg-error-soft p-4 text-sm text-error-ink"
            >
              <HiOutlineExclamationCircle className="mt-0.5 h-5 w-5 shrink-0 text-error-token" aria-hidden="true" />
              <p>{statusMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${baseId}-name`} className="mb-1.5 block text-sm font-semibold text-navy">
              Full Name <span className="text-error-token">*</span>
            </label>
            <input
              id={`${baseId}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
              placeholder="Your full name"
              className="w-full rounded-lg border border-border-token bg-surface-subtle/50 px-3.5 py-2.5 text-sm text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
            />
            {errors.name && (
              <p id={`${baseId}-name-err`} className="mt-1.5 text-xs font-medium text-error-token">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-email`} className="mb-1.5 block text-sm font-semibold text-navy">
              Business Email <span className="text-error-token">*</span>
            </label>
            <input
              id={`${baseId}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-border-token bg-surface-subtle/50 px-3.5 py-2.5 text-sm text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p id={`${baseId}-email-err`} className="mt-1.5 text-xs font-medium text-error-token">
                {errors.email}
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
              name="company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your organization"
              className="w-full rounded-lg border border-border-token bg-surface-subtle/50 px-3.5 py-2.5 text-sm text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${baseId}-service`} className="mb-1.5 block text-sm font-semibold text-navy">
              Project / Service Interest <span className="text-error-token">*</span>
            </label>
            <select
              id={`${baseId}-service`}
              name="serviceInterest"
              required
              value={serviceInterest}
              onChange={(e) => setServiceInterest(e.target.value)}
              aria-invalid={Boolean(errors.serviceInterest)}
              className="w-full rounded-lg border border-border-token bg-surface-subtle/50 px-3.5 py-2.5 text-sm text-navy focus:border-primary focus:bg-white focus:outline-none"
            >
              {serviceInterestOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`${baseId}-message`} className="mb-1.5 block text-sm font-semibold text-navy">
            Brief Description <span className="text-error-token">*</span>
          </label>
          <textarea
            id={`${baseId}-message`}
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
            placeholder="Tell us about your current systems, data/product goals, and target timeline..."
            className="w-full rounded-lg border border-border-token bg-surface-subtle/50 px-3.5 py-2.5 text-sm text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
          />
          {errors.message && (
            <p id={`${baseId}-message-err`} className="mt-1.5 text-xs font-medium text-error-token">
              {errors.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-body">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${baseId}-consent-err` : undefined}
              className="mt-0.5 h-4 w-4 rounded border-border-token text-primary-accessible focus:ring-primary"
            />
            <span>
              I acknowledge that APVR Infotech will use these details solely to respond to my project enquiry in line with the{' '}
              <a href="/privacy-policy" className="font-semibold text-primary-accessible underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.consent && (
            <p id={`${baseId}-consent-err`} className="mt-1.5 text-xs font-medium text-error-token">
              {errors.consent}
            </p>
          )}
        </div>

        <div className="pt-1">
          <FoldSend
            type="submit"
            label="Submit Project Enquiry"
            pendingLabel="Sending..."
            successLabel="Enquiry Sent"
            retryLabel="Try again"
            background="#2563EB"
            color="#FFFFFF"
            successColor="#86EFAC"
            errorColor="#FCA5A5"
            width={252}
            height={52}
            radius={10}
            triggerCount={sendTrigger}
            externalOutcome={foldOutcome}
            announceStatus={false}
          />
        </div>
      </form>
    </MotionConfig>
  );
}
