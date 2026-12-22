import { useState } from 'react';

export default function Contact({ contact }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [feedback, setFeedback] = useState({ text: '', ok: false });

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setFeedback({ text: 'Please enter a valid name.', ok: false });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFeedback({ text: 'Please enter a valid email address.', ok: false });
      return;
    }
    if (form.message.trim().length < 5) {
      setFeedback({ text: 'Please enter a message (at least 5 characters).', ok: false });
      return;
    }

    const subject = encodeURIComponent(form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setFeedback({ text: 'TRANSMISSION READY — OPENING EMAIL CLIENT', ok: true });
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <section id="contact" className="page-section">
      <div className="container">
        <div className="section-line-head">
          <span className="section-num mono">06. GET IN TOUCH</span>
          <span className="section-rule" />
        </div>

        <div className="contact-layout">
          <div>
            <h2 className="contact-heading">Let&apos;s Connect</h2>
            <p className="contact-lead">
              I am currently open to new opportunities, collaborations, and data science projects.
              Feel free to reach out to discuss a role, project, or opportunity.
            </p>

            <div className="contact-cards">
              <a className="contact-card" href={`mailto:${contact.email}`}>
                <span className="contact-icon">✉</span>
                <span>
                  <strong>Email</strong>
                  <small>{contact.email}</small>
                </span>
              </a>

              <div className="contact-card">
                <span className="contact-icon">📍</span>
                <span>
                  <strong>Location</strong>
                  <small>{contact.location || 'Bengaluru, India'}</small>
                </span>
              </div>
            </div>

            <div className="contact-socials">
              <a
                className="social-card"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{contact.linkedinHandle}</span>
              </a>
              <a
                className="social-card"
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{contact.githubHandle}</span>
              </a>
              <a
                className="social-card"
                href={contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{contact.leetcodeHandle}</span>
              </a>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-header">
              <span className="prompt">&gt;</span> Send a Message
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">
                    Your Name <span className="req">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">
                    Your Email <span className="req">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="example@gmail.com"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject (Optional)</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Subject"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Hey, Nishant I am working on..."
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-send">
                  Send Message
                </button>
                {feedback.text && (
                  <span className={`form-feedback ${feedback.ok ? 'ok' : 'err'}`}>
                    {feedback.text}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}