import { useRef, useState } from 'react';
import SocialLinks from '../common/SocialLinks';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejelkd';
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
const NAME_CHARS_REGEX = /^[\p{L}\s.'-]+$/u;
const PHONE_CHARS_REGEX = /^\+?[\d\s().-]+$/;
const REPEATED_CHAR_REGEX = /(.)\1{3,}/u;
const SPAM_MESSAGE_CHAR_REGEX = /(.)\1{5,}/u;

const INITIAL_FORM = {
  name: '',
  contactNumber: '',
  email: '',
  subject: '',
  message: '',
  _gotcha: '',
};

const FIELD_ORDER = ['name', 'contactNumber', 'email', 'subject', 'message'];

function validateField(field, value) {
  const trimmed = String(value || '').trim();

  switch (field) {
    case 'name': {
      if (!trimmed) return 'Name is required.';
      if (trimmed.length < 2) return 'Enter at least 2 characters for your name.';
      if (trimmed.length > 80) return 'Name must be 80 characters or fewer.';
      if (!NAME_CHARS_REGEX.test(trimmed)) {
        return 'Name should contain letters, spaces, periods, hyphens, or apostrophes only.';
      }
      const letterCount = (trimmed.match(/\p{L}/gu) || []).length;
      if (letterCount < 2 || REPEATED_CHAR_REGEX.test(trimmed)) {
        return 'Please enter your full name.';
      }
      return '';
    }

    case 'contactNumber': {
      if (!trimmed) return 'Contact number is required.';
      if (!PHONE_CHARS_REGEX.test(trimmed)) {
        return 'Start with an optional + and use digits, spaces, (), ., or - only.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number (7–15 digits).';
      }
      if (/^(\d)\1+$/.test(digits) || digits === '1234567890' || digits === '0123456789') {
        return 'Please enter a genuine contact number.';
      }
      if (trimmed.startsWith('+91') && (digits.length !== 12 || !/^91[6-9]\d{9}$/.test(digits))) {
        return 'Enter a valid 10-digit Indian mobile number after +91.';
      }
      return '';
    }

    case 'email': {
      if (!trimmed) return 'Email address is required.';
      if (trimmed.length > 254 || trimmed.includes('..') || trimmed.startsWith('.') || trimmed.includes('.@')) {
        return 'Enter a valid email address (e.g. you@example.com).';
      }
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. you@example.com).';
      return '';
    }

    case 'subject': {
      if (!trimmed) return 'Subject is required.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      if (trimmed.length > 140) return 'Subject must be 140 characters or fewer.';
      const alphaNumCount = (trimmed.match(/[\p{L}\d]/gu) || []).length;
      if (alphaNumCount < 3) return 'Enter a meaningful subject line.';
      return '';
    }

    case 'message': {
      if (!trimmed) return 'Message is required.';
      if (trimmed.length < 10) return 'Write at least 10 characters so I know how to help.';
      if (trimmed.length > 2000) return 'Message must be 2000 characters or fewer.';
      const letterCount = (trimmed.match(/\p{L}/gu) || []).length;
      if (letterCount < 4 || SPAM_MESSAGE_CHAR_REGEX.test(trimmed)) {
        return 'Please write a clear message describing your inquiry.';
      }
      return '';
    }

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

    if (formData._gotcha) {
      setStatus('success');
      setFeedback("Thanks for reaching out — your message has been sent and I'll reply shortly.");
      setFormData(INITIAL_FORM);
      return;
    }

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

  const isFieldValid = (name) =>
    Boolean(touched[name]) && !errors[name] && formData[name].trim().length > 0;

  const messageLen = formData.message.trim().length;

  return (
    <section id="contact" className="section-shell reveal-section">
      <div className="section-header">
        <h2 id="contact-heading" className="section-heading instrument-serif contact-serif-title">
          Contact
        </h2>
      </div>

      <div className="contact-form-card">
        <div className="contact-form-intro">
          <span className="mono-meta">send a message</span>
        </div>

        <form
          action={FORMSPREE_ENDPOINT}
          method="POST"
          noValidate
          onSubmit={handleSubmit}
          className="contact-form"
          toolname="sendContactInquiry"
          tooldescription="Send a project inquiry, hiring request, or collaboration message to Satyam Mishra."
        >
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={formData._gotcha}
            onChange={handleChange}
            className="contact-honeypot"
          />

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
                toolparamdescription="Sender's full name (2-80 characters)."
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`contact-input ${errors.name ? 'is-invalid' : isFieldValid('name') ? 'is-valid' : ''}`}
              />
              {errors.name && (
                <span id="contact-name-error" className="contact-field-error" role="alert">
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
                toolparamdescription="Sender's phone number with 7-15 digits (optional country code)."
                value={formData.contactNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.contactNumber)}
                aria-describedby={errors.contactNumber ? 'contact-number-error' : undefined}
                className={`contact-input ${errors.contactNumber ? 'is-invalid' : isFieldValid('contactNumber') ? 'is-valid' : ''}`}
              />
              {errors.contactNumber && (
                <span id="contact-number-error" className="contact-field-error" role="alert">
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
                toolparamdescription="Sender's valid email address for replies."
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`contact-input ${errors.email ? 'is-invalid' : isFieldValid('email') ? 'is-valid' : ''}`}
              />
              {errors.email && (
                <span id="contact-email-error" className="contact-field-error" role="alert">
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
                toolparamdescription="Short inquiry subject line (3-140 characters)."
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`contact-input ${errors.subject ? 'is-invalid' : isFieldValid('subject') ? 'is-valid' : ''}`}
              />
              {errors.subject && (
                <span id="contact-subject-error" className="contact-field-error" role="alert">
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
                toolparamdescription="Detailed inquiry message body (10-2000 characters)."
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`contact-textarea ${errors.message ? 'is-invalid' : isFieldValid('message') ? 'is-valid' : ''}`}
              />
              {errors.message && (
                <span id="contact-message-error" className="contact-field-error" role="alert">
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

      <SocialLinks profile={profile} />
    </section>
  );
}
