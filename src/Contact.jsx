import React, { useState } from "react";
import "./Contact.css";

const EMAIL = "sriniketanuk@gmail.com";
const GITHUB = "https://github.com/sriniketan1705";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject);

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section className="contact-section" id="contact">

        <div className="contact-left">

          <div className="contact-kicker">
            <span></span>
            GET IN TOUCH
          </div>

          <h2>
            Let's Work
            <br />
            Together<span>.</span>
          </h2>

          <p className="contact-description">
            Have a project in mind? Want to collaborate or just
            say hello? I'd love to hear from you.
          </p>

          <div className="contact-details">

            <div className="contact-detail">

              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3" y="5" width="18" height="14"
                    rx="2" stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="m3 7 9 6 9-6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                </svg>
              </div>

              <div>
                <small>Email</small>
                <a href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </div>

            </div>

            <div className="contact-detail">

              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12" cy="12" r="9"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              <div>
                <small>Availability</small>
                <p>Open to opportunities</p>
              </div>

            </div>

          </div>

          <div className="contact-socials">

            <small>Find me online</small>

            <div className="contact-social-row">

              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.9c0-1 .1-1.5-.5-2.1 2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.5 1.3a13 13 0 0 0-6.2 0C6.4 2.6 5.4 3 5.4 3a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4 9.6c0 4.7 2.8 5.7 5.5 6-.5.5-.6 1-.5 2.1v3.8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3" y="5" width="18" height="14"
                    rx="2" stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="m3 7 9 6 9-6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                </svg>
              </a>

            </div>

          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="contact-form-heading">
            <h3>Send a Message</h3>
            <span>↗</span>
          </div>

          <div className="contact-form-grid">

            <label>
              Your Name

              <input
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address

              <input
                name="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

          </div>

          <label>
            Subject

            <input
              name="subject"
              placeholder="Project inquiry"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Message

            <textarea
              name="message"
              placeholder="Tell me about your project or idea..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>

          <button
            className="contact-send-button"
            type="submit"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            Send Message

            <span>→</span>
          </button>

        </form>

      </section>

      <footer className="contact-footer">

        <div>
          <strong>SRI NIKETAN<span>.</span></strong>
          <p>Software Developer · AI Enthusiast</p>
        </div>

        <div className="contact-footer-right">
          <p>
            © {new Date().getFullYear()} Sri Niketan.
            All rights reserved.
          </p>

          <p>Built with passion & a little coffee ☕</p>
        </div>

      </footer>
    </>
  );
}