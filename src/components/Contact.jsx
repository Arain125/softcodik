import '../assets/css/Contact.css';
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

import t1 from '../assets/images/t1.png';
import quotePng from '../assets/images/quote.png';

// ===== EMAILJS CONFIG =====
const SERVICE_ID = 'service_oxtx1sr';
const ADMIN_TEMPLATE_ID = 'template_jtdh5dq';   // Admin ko email (aapko)
const USER_TEMPLATE_ID = 'template_9utupkz';    // User ko Thank You email
const PUBLIC_KEY = 'Y-3eRhZkYp7ySpsD-';
// ==========================

const testimonials = [
  {
    text: '"We didn\'t even have a proper website before working with SOFCODTEC. They built us a beautiful WordPress site with online ordering integration. Now were getting 15-20 orders daily through the website alone. The team was professional, patient with our questions, and delivered exactly what they promised. Highly recommend!"',
    name: 'Raheem Khan',
    designation: 'Owner, Khan\'s Restaurant',
    avatar: t1,
  },
  {
    text: '"SOFCODTEC completely transformed our online store. Our old Shopify site was slow and outdated. They rebuilt it from scratch, and within the first month, we saw a 40% increase in sales. The checkout process is seamless now, and customers love the mobile experience. Best investment we\'ve made for our business!"',
    name: 'Sarah Ahmed',
    designation: 'Founder, Luxe Boutique',
    avatar: t1,
  },
  {
    text: '"SOFCODTEC didn\'t just build us a website - they built our entire brand. From logo design to our Shopify store to social media strategy, everything is cohesive and professional. We launched 3 months ago and already hit 6 figures in revenue. Their attention to detail and understanding of what converts is unmatched. Worth every penny!"',
    name: 'Jeff Ali',
    designation: 'CEO, FitLife Supplements',
    avatar: t1,
  },
  {
    text: '"The email automation system SOFCODTEC set up for us is a game-changer. We went from manually sending emails to having complete automated sequences that nurture our leads. Our email open rates increased from 18% to 45%, and we\'re generating an extra $8K monthly from automated campaigns. They really understand marketing, not just development."',
    name: 'Jessica Martinez',
    designation: 'Marketing Director, TechFlow Solutions',
    avatar: t1,
  },
];

function Contact() {
  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    helpNeeded: '',
    hearAbout: '',
  });

  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const showTestimonial = (index) => {
    let i = index;
    if (i >= testimonials.length) i = 0;
    if (i < 0) i = testimonials.length - 1;
    setCurrent(i);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const templateParams = {
      from_name: formData.fullName,
      from_email: formData.email,
      company: formData.company,
      message: formData.helpNeeded,
      hear_about: formData.hearAbout,
      // User template ke liye
      name: formData.fullName,
      email: formData.email,
    };

    try {
      // 1. Admin ko email bhejo
      await emailjs.send(SERVICE_ID, ADMIN_TEMPLATE_ID, templateParams, PUBLIC_KEY);

      // 2. User ko Thank You email bhejo
      await emailjs.send(SERVICE_ID, USER_TEMPLATE_ID, templateParams, PUBLIC_KEY);

      setStatus('success');
      setFormData({
        fullName: '',
        company: '',
        email: '',
        helpNeeded: '',
        hearAbout: '',
      });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }
  };

  const progressWidth = ((current + 1) / testimonials.length) * 100;

  return (
    <section className="testimonials-contact-section">
      <h2 className="testimonials-heading">
        Ready to Stop Guessing and Start Growing?
      </h2>
      <p className="testimonials-text">
        Book a free 30-minute intro meeting. No pressure. No pitch.<br />
        Just an honest conversation about your business and how we might help.
      </p>

      <div className="testimonials-contact-container">
        <div className="testimonials-contact-wrapper">

          {/* LEFT: Testimonials Slider */}
          <div className="testimonials-slider-column">
            <div className="testimonial-slider-wrapper">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={`testimonial-slide${i === current ? ' active-testimonial' : ''}`}
                >
                  <div className="quote-icon">
                    <img src={quotePng} alt="Quote" />
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-footer">
                    <img src={t.avatar} alt={t.name} className="client-avatar" />
                    <div className="client-info">
                      <h4 className="client-name">{t.name}</h4>
                      <p className="client-designation">{t.designation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <span
                  key={i}
                  className={`dot${i === current ? ' active-dot' : ''}`}
                  onClick={() => showTestimonial(i)}
                />
              ))}
            </div>

            <div className="testimonial-mobile-bar" style={{ width: `${progressWidth}%` }} />
          </div>

          {/* RIGHT: Contact Form */}
          <div className="contact-form-column">

            {/* Success Message */}
            {status === 'success' && (
              <div className="form-success-msg">
                ✅ Thank you! Your message has been sent. We'll get back to you soon!
              </div>
            )}

            {/* Error Message */}
            {status === 'error' && (
              <div className="form-error-msg">
                ❌ Something went wrong. Please try again or email us directly.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-field-label">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-input"
                    placeholder="Your Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-field-label">Your Company</label>
                  <input
                    type="text"
                    name="company"
                    className="form-input"
                    placeholder="Your Company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-field-label">E-mail</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-field-label">How Can We Help You?</label>
                <textarea
                  name="helpNeeded"
                  className="form-textarea"
                  placeholder="Tell us about your needs..."
                  value={formData.helpNeeded}
                  onChange={handleChange}
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-field-label">How Did You Hear About Us?</label>
                <select
                  name="hearAbout"
                  className="form-select"
                  value={formData.hearAbout}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an option</option>
                  <option value="google">Google Search</option>
                  <option value="social">Social Media</option>
                  <option value="referral">Referral</option>
                  <option value="advertisement">Advertisement</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                className="form-submit-btn"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'SENDING...' : 'PROCEED WITH CALL BOOKING'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;