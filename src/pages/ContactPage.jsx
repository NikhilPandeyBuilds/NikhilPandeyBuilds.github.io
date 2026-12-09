import React, { useState } from 'react';
import { personalData } from '../data/siteData';
import { SITE_CONFIG } from '../config/site';
import { SEO } from '../components/SEO';
import { Link } from '../router/Router';
import {
  IconMail,
  IconGithub,
  IconLinkedin,
  IconCopy,
  IconCheck,
  IconExternalLink,
  IconArrowRight,
  IconSend,
} from '../components/Icons';

export const ContactPage = ({ onToast }) => {
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'delivered' | 'mailto-prepared' | 'error'
  const [errorBanner, setErrorBanner] = useState('');

  const hasWeb3FormsKey = Boolean(SITE_CONFIG.web3formsAccessKey && SITE_CONFIG.web3formsAccessKey.trim());

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.contact.email);
    setCopied(true);
    if (onToast) {
      onToast('Email address copied to clipboard!');
    }
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (errorBanner) setErrorBanner('');
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Please specify a subject.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please write a message.';
    } else if (formData.message.trim().length < 15) {
      errs.message = 'Message must be at least 15 characters.';
    }
    return errs;
  };

  const buildMailtoUrl = () => {
    const subjectEncoded = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    return `mailto:${personalData.contact.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Silent drop if hidden honeypot field was filled by a bot
    if (formData.botcheck) {
      return;
    }

    setErrors({});
    setErrorBanner('');

    if (!hasWeb3FormsKey) {
      const mailtoUrl = buildMailtoUrl();
      window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
      setSubmitStatus('mailto-prepared');
      if (onToast) {
        onToast('Email draft prepared in your default mail client.');
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsAccessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: `[Portfolio] ${formData.subject.trim()}`,
          message: formData.message.trim(),
          from_name: 'Nikhil Pandey Portfolio',
          botcheck: '',
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus('delivered');
        if (onToast) {
          onToast('Message delivered successfully!');
        }
      } else {
        setSubmitStatus('error');
        setErrorBanner(data.message || 'Unable to deliver message automatically. Please use direct email or copy the address below.');
      }
    } catch {
      setSubmitStatus('error');
      setErrorBanner('Network error prevented automatic delivery. Please use the direct email button or copy the email address below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '', botcheck: '' });
    setSubmitStatus(null);
    setErrors({});
    setErrorBanner('');
  };

  return (
    <>
      <SEO
        title="Nikhil Pandey — Contact"
        description="Connect directly with Nikhil Pandey for discussions on AI/ML systems, product engineering, software architecture, and collaborative projects."
        path="/contact"
      />

      <section className="section page-section" id="contact-page" aria-labelledby="contact-page-heading">
        <div className="container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Contact</span>
          </nav>

          <div className="section-header">
            <span className="section-pretitle">Direct Communication</span>
            <h1 id="contact-page-heading" className="section-title">
              Let's Connect &amp; <em className="editorial-italic">Collaborate.</em>
            </h1>
            <p className="section-subtitle">
              Open to discussions with builders, researchers, founders, and engineers working on practical software systems and technical challenges.
            </p>
          </div>

          <div className="contact-main-grid">
            {/* Left: Interactive Contact Form */}
            <div className="card-surface contact-form-panel">
              <h2 className="contact-panel-title">Send a Direct Message</h2>
              <p className="contact-panel-desc">
                Have a project idea, question, or hackathon collaboration proposal? Complete the form below.
              </p>

              {submitStatus === 'delivered' ? (
                <div className="form-status-box form-status-success" role="status">
                  <div className="form-status-icon">
                    <IconCheck size={24} />
                  </div>
                  <h3>Message Delivered</h3>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Your inquiry has been delivered directly to Nikhil&apos;s inbox.
                  </p>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
                    Send Another Message
                  </button>
                </div>
              ) : submitStatus === 'mailto-prepared' ? (
                <div className="form-status-box form-status-info" role="status">
                  <div className="form-status-icon">
                    <IconMail size={24} />
                  </div>
                  <h3>Draft Prepared in Your Email App</h3>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Direct web form dispatch activates once <code>VITE_WEB3FORMS_KEY</code> is configured — in the meantime, your message draft was opened in your email client for{' '}
                    <code>{personalData.contact.email}</code>.
                  </p>
                  <div className="form-status-actions">
                    <a href={buildMailtoUrl()} className="btn btn-primary btn-sm">
                      <IconMail size={14} />
                      <span>Re-open Email Draft</span>
                    </a>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyEmail}>
                      {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                      <span>{copied ? 'Email Copied' : 'Copy Email Address'}</span>
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
                      Edit Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="contact-form">
                  {errorBanner && (
                    <div className="form-error-banner" role="alert">
                      <p>{errorBanner}</p>
                      <div className="form-status-actions">
                        <a href={buildMailtoUrl()} className="btn btn-primary btn-sm">
                          <IconMail size={14} />
                          <span>Open in Email App</span>
                        </a>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyEmail}>
                          {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                          <span>{copied ? 'Copied' : 'Copy Email'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Honeypot anti-spam trap */}
                  <input
                    type="text"
                    name="botcheck"
                    value={formData.botcheck}
                    onChange={handleInputChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
                  />

                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">YOUR NAME *</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Morgan"
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <span className="field-error-msg" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. alex@example.com"
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <span className="field-error-msg" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">SUBJECT *</label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Hackathon Collaboration / Engineering Discussion"
                      className={`form-input ${errors.subject ? 'input-error' : ''}`}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.subject)}
                    />
                    {errors.subject && (
                      <span className="field-error-msg" role="alert">
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">MESSAGE *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here (minimum 15 characters)..."
                      className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <span className="field-error-msg" role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={isSubmitting}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <IconSend size={16} />
                    <span>
                      {isSubmitting
                        ? 'Sending Message...'
                        : hasWeb3FormsKey
                          ? 'Send Message'
                          : 'Open in Email App'}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right: Direct Channels & Verified Lineage */}
            <div className="contact-sidebar">
              <div className="card-surface contact-channels-card">
                <h3 className="contact-sidebar-title">Direct Communication Channels</h3>

                <div className="channel-row">
                  <div className="channel-info">
                    <IconMail size={20} className="channel-icon" />
                    <div>
                      <div className="channel-label">EMAIL</div>
                      <div className="channel-value">{personalData.contact.email}</div>
                    </div>
                  </div>
                  <div className="channel-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href={`mailto:${personalData.contact.email}`}
                      className="btn btn-primary btn-sm"
                      aria-label="Send direct email"
                    >
                      Mail
                    </a>
                  </div>
                </div>

                <div className="channel-row">
                  <div className="channel-info">
                    <IconLinkedin size={20} className="channel-icon" />
                    <div>
                      <div className="channel-label">LINKEDIN</div>
                      <div className="channel-value">/in/nikhilpandeybharat</div>
                    </div>
                  </div>
                  <a
                    href={personalData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    aria-label="Connect on LinkedIn"
                  >
                    <span>Connect</span>
                    <IconExternalLink size={13} />
                  </a>
                </div>

                <div className="channel-row channel-row--last">
                  <div className="channel-info">
                    <IconGithub size={20} className="channel-icon" />
                    <div>
                      <div className="channel-label">GITHUB</div>
                      <div className="channel-value">@{personalData.contact.githubUsername}</div>
                    </div>
                  </div>
                  <a
                    href={personalData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    aria-label="Open GitHub profile"
                  >
                    <span>Profile</span>
                    <IconExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="card-surface contact-base-card">
                <div className="contact-base-kicker">LOCATION &amp; ACADEMIC BASE</div>
                <div className="contact-base-org">{personalData.education.institution}</div>
                <div className="contact-base-sub">
                  Navi Mumbai, Maharashtra, India · {personalData.education.currentStage} {personalData.education.degree} ({personalData.education.specialization})
                </div>
              </div>
            </div>
          </div>

          <div className="cross-link-banner">
            <div>
              <h3>Review Engineering Credentials</h3>
              <p>Looking for technical capabilities or official resume?</p>
            </div>
            <div className="cross-link-actions">
              <Link to="/skills" className="btn btn-secondary btn-sm">
                <span>View Skills</span>
                <IconArrowRight size={14} className="btn-arrow-icon" />
              </Link>
              <Link to="/resume" className="btn btn-primary btn-sm">
                <span>View Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
