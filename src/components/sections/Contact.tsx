'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import githubIcon from '@/app/assets/icons/github.svg';
import telegramIcon from '@/app/assets/icons/telegram.svg';
import emailIcon from '@/app/assets/icons/email.svg';
import { BobbingDots } from '@/components/ui/LoadingUi';

export const Contact: React.FC = () => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);


const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();


  if (name.length > 80 || email.length > 254 || message.length > 5000) {
    setStatus('One or more fields exceed the maximum length.');
    return;
  }
    if (name.length < 3 || email.length < 5 || message.length < 10) {
    setStatus('One or more fields are too short.');
    return;
  }



  setIsSubmitting(true);
  setStatus('Sending...');

  try {
    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });

    if (response.ok) {
      setStatus('Thank you! Your message has been sent.');
      setForm({
        name: '',
        email: '',
        message: '',
      });
    } else {
      setStatus('An error occurred while sending. Please try again.');
    }
  } catch {
    setStatus('Network error. Please check your connection.');
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-main-card">
          <div className="section-label">04 / CONTACT</div>
          <h2 className="contact-heading">
            Let’s build something <br />
            <span className="text-purple-gradient">together.</span>
          </h2>
          <p className="contact-subtext">
            Have an idea, a project, or just want to connect? Send me a message or reach out via social links below.
          </p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                placeholder="Your name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                placeholder="your.email@example.com"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={4}
                placeholder="Tell me about your project or idea..."
                className="form-input"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary btn-large contact-action-btn"
            >
              {isSubmitting ?
              <span className="inline-flex items-center gap-1">
                Loading <BobbingDots />
               </span>  
               : 'Send Message ↗'}
            </button>

            {status && <p className="form-status">{status}</p>}
          </form>

          <div className="contact-social-grid">
            <a
              href="https://github.com/DimaL-svg"
              className="social-card"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">
                <Image src={githubIcon} width="24" height="24" alt="GitHub" />
              </span>
              <div>
                <span className="social-platform">GITHUB</span>
                <span className="social-handle">@DimaL-svg</span>
              </div>
              <span className="social-arrow">↗</span>
            </a>

            <a href="mailto:dimalitvinenko34@gmail.com" className="social-card">
              <span className="social-icon">
                <Image src={emailIcon} width="24" height="24" alt="Email" />
              </span>
              <div>
                <span className="social-platform">EMAIL</span>
                <span className="social-handle">dimalitvinenko34@gmail.com</span>
              </div>
              <span className="social-arrow">↗</span>
            </a>

            <a
              href="https://t.me/DLU_678"
              className="social-card"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">
                <Image src={telegramIcon} width="24" height="24" alt="Telegram" />
              </span>
              <div>
                <span className="social-platform">TELEGRAM</span>
                <span className="social-handle">@DLU_678</span>
              </div>
              <span className="social-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;