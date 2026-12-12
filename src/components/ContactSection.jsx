import { useRef, useState } from 'react';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejelkd';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_REGEX = /^[+\d\s().-]+$/;

const INITIAL_FORM = {
  name: '',
  contactNumber: '',
  email: '',
  subject: '',
  message: '',
};

const FIELD_ORDER = ['name', 'contactNumber', 'email', 'subject', 'message'];

function validateField(field, value) {
  const trimmed = String(value || '').trim();

  switch (field) {
    case 'name':
      if (!trimmed) return 'Name is required.';
      if (trimmed.length < 2) return 'Enter at least 2 characters for your name.';
      if (trimmed.length > 80) return 'Name must be 80 characters or fewer.';
      return '';

    case 'contactNumber': {
      if (!trimmed) return 'Contact number is required.';
      if (!PHONE_CHARS_REGEX.test(trimmed)) {
        return 'Use numbers, spaces, +, -, or parentheses only.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number (7–15 digits).';
      }
      return '';
    }

    case 'email':
      if (!trimmed) return 'Email address is required.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. you@example.com).';
      return '';

    case 'subject':
      if (!trimmed) return 'Subject is required.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      if (trimmed.length > 140) return 'Subject must be 140 characters or fewer.';
      return '';

    case 'message':
      if (!trimmed) return 'Message is required.';
      if (trimmed.length < 10) return 'Write at least 10 characters so I know how to help.';
      if (trimmed.length > 2000) return 'Message must be 2000 characters or fewer.';
      return '';

    default:
      return '';
  }
}

function validateAll(values) {
  const nextErrors = {};
  for (const key of FIELD_ORDER) {
    const err = validateField(key, values[key]);
    if (err) nextErrors[key] = err;
  }
  return nextErrors;
}

function SocialIcon({ name }) {
  switch (name) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 6.5 12 13l8.5-6.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M21.327 8.566c0-4.339-2.843-5.61-2.843-5.61-1.433-.658-3.894-.935-6.451-.956h-.063c-2.557.021-5.016.298-6.45.956 0 0-2.843 1.272-2.843 5.61 0 .993-.019 2.181.012 3.441.103 4.243.778 8.425 4.701 9.463 1.809.479 3.362.579 4.612.51 2.268-.126 3.541-.809 3.541-.809l-.075-1.646s-1.621.511-3.441.449c-1.804-.062-3.707-.194-3.999-2.409a4.523 4.523 0 0 1-.04-.621s1.77.433 4.014.536c1.372.063 2.658-.08 3.965-.236 2.506-.299 4.688-1.843 4.962-3.254.434-2.223.398-5.424.398-5.424Zm-3.353 5.59h-2.081V9.057c0-1.075-.452-1.62-1.357-1.62-1 0-1.501.647-1.501 1.927v2.79h-2.069V9.364c0-1.28-.501-1.927-1.502-1.927-.905 0-1.357.546-1.357 1.62v5.099H6.026V8.903c0-1.074.273-1.927.823-2.558.566-.631 1.307-.955 2.228-.955 1.065 0 1.872.409 2.405 1.228l.518.869.519-.869c.533-.819 1.34-1.228 2.405-1.228.92 0 1.662.324 2.228.955.55.631.822 1.484.822 2.558v5.253Z" />
        </svg>
      );
  }
}

/**
 * Contact section with validated Formspree JSON integration and social links bar.
 */
export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const fieldRefs = useRef({});

  const socialItems = [
    { key: 'github', label: 'GitHub', url: profile.socials.github },
    { key: 'linkedin', label: 'LinkedIn', url: profile.socials.linkedin },
    { key: 'email', label: 'Email', url: profile.email ? `mailto:${profile.email}` : '' },
    { key: 'x', label: 'X', url: profile.socials.x },
    { key: 'instagram', label: 'Instagram', url: profile.socials.instagram },
    { key: 'mastodon', label: 'Mastodon', url: profile.socials.mastodon },
  ].filter((item) => Boolean(item.url));

  const setFieldRef = (name) => (el) => {
    fieldRefs.current[name] = el;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name] || errors[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }

    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const validationErrors = validateAll(formData);
    const allTouched = Object.fromEntries(FIELD_ORDER.map((k) => [k, true]));
    setTouched(allTouched);
    setErrors(validationErrors);

    const firstInvalid = FIELD_ORDER.find((key) => Boolean(validationErrors[key]));
    if (firstInvalid) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const payload = {
      name: formData.name.trim(),
      contactNumber: formData.contactNumber.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      _replyto: formData.email.trim(),
      _subject: formData.subject.trim(),
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        setStatus('success');
        setFeedback("Thanks for reaching out — your message has been sent and I'll reply shortly.");
        setFormData(INITIAL_FORM);
        setErrors({});
        setTouched({});
        return;
      }

      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        const apiFieldErrors = {};
        for (const err of data.errors) {
          if (err.field && FIELD_ORDER.includes(err.field) && err.message) {
            apiFieldErrors[err.field] = err.message;
          }
        }
        if (Object.keys(apiFieldErrors).length > 0) {
          setErrors((prev) => ({ ...prev, ...apiFieldErrors }));
        }
        const summary = data.errors.map((err) => err.message).filter(Boolean).join(', ');
        setStatus('error');
        setFeedback(summary || 'Could not send message. Please check your details and try again.');
        return;
      }

      setStatus('error');
      setFeedback(data?.error || 'Could not send message. Please check your details and try again.');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your message. Please check your connection and try again.');
    }
  };

  const messageLen = formData.message.trim().length;

  return (
    <section id="contact" className="section-shell reveal-section">
      <div className="section-header">
        <h2 className="section-heading instrument-serif contact-serif-title">Contact</h2>
      </div>

      <div className="contact-form-card">
        <div className="contact-form-intro">
          <span className="mono-meta">send a message</span>
          <p className="exp-summary contact-form-subtitle">
            Have a project, role, or collaboration in mind? Drop your details below.
          </p>
        </div>

        <form
          action={FORMSPREE_ENDPOINT}
          method="POST"
          noValidate
          onSubmit={handleSubmit}
          className="contact-form"
        >
          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-name" className="contact-label">
                Name <span className="contact-req" aria-hidden="true">*</span>
              </label>
              <input
                ref={setFieldRef('name')}
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`contact-input ${errors.name ? 'is-invalid' : ''}`}
              />
              {errors.name && (
                <span id="contact-name-error" className="contact-field-error">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-number" className="contact-label">
                Contact Number <span className="contact-req" aria-hidden="true">*</span>
              </label>
              <input
                ref={setFieldRef('contactNumber')}
                id="contact-number"
                name="contactNumber"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={formData.contactNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.contactNumber)}
                aria-describedby={errors.contactNumber ? 'contact-number-error' : undefined}
                className={`contact-input ${errors.contactNumber ? 'is-invalid' : ''}`}
              />
              {errors.contactNumber && (
                <span id="contact-number-error" className="contact-field-error">
                  {errors.contactNumber}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email" className="contact-label">
                Email <span className="contact-req" aria-hidden="true">*</span>
              </label>
              <input
                ref={setFieldRef('email')}
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`contact-input ${errors.email ? 'is-invalid' : ''}`}
              />
              {errors.email && (
                <span id="contact-email-error" className="contact-field-error">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject" className="contact-label">
                Subject <span className="contact-req" aria-hidden="true">*</span>
              </label>
              <input
                ref={setFieldRef('subject')}
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={140}
                placeholder="Project inquiry / Hiring / Collaboration"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`contact-input ${errors.subject ? 'is-invalid' : ''}`}
              />
              {errors.subject && (
                <span id="contact-subject-error" className="contact-field-error">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="contact-field contact-field-full">
              <div className="contact-label-row">
                <label htmlFor="contact-message" className="contact-label">
                  Message <span className="contact-req" aria-hidden="true">*</span>
                </label>
                <span className="contact-char-count">{messageLen} / 2000</span>
              </div>
              <textarea
                ref={setFieldRef('message')}
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                placeholder="Tell me a little about your project or inquiry..."
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`contact-textarea ${errors.message ? 'is-invalid' : ''}`}
              />
              {errors.message && (
                <span id="contact-message-error" className="contact-field-error">
                  {errors.message}
                </span>
              )}
            </div>
          </div>

          <div className="contact-form-footer">
            <div
              className={`contact-status ${status === 'success' ? 'is-success' : ''} ${status === 'error' ? 'is-error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="submit-btn contact-submit-btn"
            >
              {status === 'submitting' ? 'sending...' : 'send message →'}
            </button>
          </div>
        </form>
      </div>

      <div className="social-bar" aria-label="Contact and social links">
        <span className="social-bar-label">elsewhere</span>
        <div className="social-pills-row">
          {socialItems.map((item) => (
            <a
              key={item.key}
              href={item.url}
              target={item.key === 'email' ? undefined : '_blank'}
              rel={item.key === 'email' ? undefined : 'noopener noreferrer'}
              className="social-pill"
            >
              <span className="social-icon-box">
                <SocialIcon name={item.key} />
              </span>
              <span>{item.label}</span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
