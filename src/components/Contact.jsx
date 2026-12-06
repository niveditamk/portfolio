import React, { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from './Icons';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ onShowToast }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', text: string }

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    onShowToast(`Copied ${fieldName} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setSubmitStatus({
        type: 'error',
        text: 'Please fill in your Name, Email Address, and Message.',
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setSubmitStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (message.length < 10) {
      setSubmitStatus({
        type: 'error',
        text: 'Please include at least 10 characters in your message.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _subject: subject ? `Portfolio Inquiry: ${subject}` : `New Portfolio Message from ${name}`,
          message: `Sender Name: ${name}\nSender Email: ${email}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === 'false') || (data && data.success === false)) {
        throw new Error(
          data?.message || 'Unable to deliver your message right now. Please email directly.'
        );
      }

      setSubmitStatus({
        type: 'success',
        text: `Message sent successfully to ${PROFILE.email}.`,
      });
      onShowToast('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        text:
          err.message ||
          `Could not reach the email delivery service. You can email ${PROFILE.email} directly or message on WhatsApp.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section reveal-section">
      <div className="section-title-wrapper">
        <div className="section-tag">
          <Mail size={14} />
          <span>Get In Touch</span>
        </div>
        <h2 className="section-title">Contact &amp; Collaboration</h2>
        <p className="section-subtitle">
          Open to Full Stack Developer, AI Engineer, and MCA fresher software roles.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info-card">
          <h3 className="contact-card-heading">Contact Information</h3>

          <div className="contact-item">
            <div className="contact-icon-box">
              <Mail size={22} />
            </div>
            <div>
              <div className="contact-label">Email</div>
              <div className="contact-val">
                <span>{PROFILE.email}</span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(PROFILE.email, 'Email')}
                  title="Copy Email"
                  aria-label="Copy email address"
                >
                  {copiedField === 'Email' ? (
                    <Check size={16} color="var(--accent-cyan)" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-box">
              <WhatsAppIcon size={22} />
            </div>
            <div>
              <div className="contact-label">WhatsApp</div>
              <div className="contact-val-phone-row">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat on WhatsApp"
                  className="whatsapp-badge-link"
                >
                  <WhatsAppIcon size={15} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-box">
              <MapPin size={22} />
            </div>
            <div>
              <div className="contact-label">Location</div>
              <div className="contact-val">
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-box">
              <LinkedInIcon size={22} />
            </div>
            <div>
              <div className="contact-label">LinkedIn Profile</div>
              <div className="contact-val">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-profile-link"
                >
                  {PROFILE.linkedinHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-box">
              <GitHubIcon size={22} />
            </div>
            <div>
              <div className="contact-label">GitHub</div>
              <div className="contact-val">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-profile-link"
                >
                  github.com/{PROFILE.githubUsername}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-box">
              <InstagramIcon size={22} />
            </div>
            <div>
              <div className="contact-label">Instagram</div>
              <div className="contact-val">
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-profile-link"
                >
                  instagram.com/__nivi_diaries__
                </a>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h3 className="contact-card-heading">Send Me a Message</h3>

          {submitStatus && (
            <div
              className={
                submitStatus.type === 'success' ? 'form-success-banner' : 'form-error-banner'
              }
              role="alert"
            >
              {submitStatus.type === 'success' ? (
                <CheckCircle2 size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              <span>{submitStatus.text}</span>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="contact-name">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              className="form-input"
              placeholder="e.g. Alex Morgan"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-email">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              className="form-input"
              placeholder="alex@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-subject">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              className="form-input"
              placeholder="Full Stack / AI Role Inquiry"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              className="form-textarea"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            <Mail size={18} />
            <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
