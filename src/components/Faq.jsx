import { useState } from 'react';
import '../assets/css/Faq.css';

const faqs = [
  {
    question: 'What happens in the free intro meeting?',
    answer: "We spend 30-45 minutes learning about your business, goals, and challenges. We ask questions to understand your users and what's not working currently. There's no sales pitch—just conversation. After the call, if we think we can help, we'll create a proposal. If we're not the right fit, we'll tell you honestly and might recommend someone who is.",
  },
  {
    question: 'How much does a project typically cost?',
    answer: 'Every project is different. After our discovery meeting, we provide a detailed proposal with clear pricing based on your specific needs and scope.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Timelines vary by project complexity. A simple website may take 2-4 weeks, while a full product build can take 2-4 months. We always give you a realistic timeline upfront.',
  },
  {
    question: 'Do you work with startups or only established businesses?',
    answer: 'We work with both! From early-stage startups to established companies. What matters is that you have a clear goal and are ready to invest in a quality solution.',
  },
  {
    question: "What if I don't know which service I need?",
    answer: "That's completely fine! Book a free meeting and we'll help you figure it out. We'll listen to your challenges and recommend the best path forward.",
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes, we offer flexible payment structures. Typically we work with milestone-based payments so you only pay as the project progresses.',
  },
  {
    question: 'Will I own everything you create?',
    answer: 'Absolutely. Once the project is complete and final payment is made, you own 100% of everything we build — code, designs, and all assets.',
  },
  {
    question: 'Do you provide ongoing support after launch?',
    answer: 'Yes! We offer optional ongoing support and maintenance packages to keep your product running smoothly after launch.',
  },
  {
    question: 'What platforms and technologies do you work with?',
    answer: 'We work with a wide range — React, Next.js, WordPress, Webflow, Shopify, Flutter, and more. We choose the best tool based on your needs, not our preferences.',
  },
  {
    question: 'Why should we choose you over other agencies?',
    answer: "Because we listen first. We don't sell you a solution before understanding your problem. Our process is transparent, collaborative, and focused on results that actually matter to your business.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        {/* Heading */}
        <h2 className="faq-heading">Frequently Asked Questions</h2>
        <p className="faq-subtext">Clear answers to help you make an informed decision.</p>

        {/* FAQ List */}
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item${openIndex === index ? ' faq-item--open' : ''}`}
            >
              <button className="faq-question" onClick={() => toggle(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>

              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <div className="faq-cta">
          <h3 className="faq-cta-heading">Still Have Questions?</h3>
          <a href="https://calendly.com/sofcodtec/quick-discovery-call" className="faq-cta-btn">
            LET'S TALK. BOOK YOUR FREE INTRO MEETING.
          </a>
        </div>

      </div>
    </section>
  );
}

export default Faq;