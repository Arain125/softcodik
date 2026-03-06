import { useState } from 'react';
import '../assets/css/Work-with.css';

import icon1 from '../assets/images/Layer_1 (2).svg';
import icon2 from '../assets/images/Vector.svg';
import icon3 from '../assets/images/Layer_1 (3).svg';
import icon4 from '../assets/images/Layer_1 (4).svg';
import icon5 from '../assets/images/Layer_1 (5).svg';
import icon6 from '../assets/images/Layer_1 (6).svg';
import icon7 from '../assets/images/Layer_1 (7).svg';

const steps = [
  {
    icon: icon1,
    heading: 'Discovery Meeting (FREE)',
    duration: 'Duration: 30-45 minutes',
    whatHappens: "We learn about your business, goals, and challenges. You share what is working and what's not. Zero pressure, zero sales pitch. Just listening and understanding.",
    outcome: "→ You get clarity on your challenges, and we determine if we're a good fit.",
  },
  {
    icon: icon2,
    heading: 'Strategy & Proposal',
    duration: 'Duration: 3-5 days',
    whatHappens: 'We analyze your needs and research your market. We create a tailored solution strategy with a clear proposal including scope, timeline, and investment.',
    outcome: '→ You receive a detailed plan with clear pricing and realistic timeline expectations.',
  },
  {
    icon: icon3,
    heading: 'Project Set Up',
    duration: 'Duration: Week 1',
    whatHappens: 'We finalize project scope, set up communication channels, gather necessary assets, and introduce you to the team working on your project.',
    outcome: '→ Clear project roadmap with aligned expectations and everything needed to start building.',
  },
  {
    icon: icon4,
    heading: 'Design & Development',
    duration: 'Duration: Varies by project',
    whatHappens: "Regular updates with weekly or bi-weekly check-ins. You're involved at key milestones, iterative approach. Design → Review → Refine → Build.",
    outcome: '→ You see consistent progress and your feedback shapes the final product.',
  },
  {
    icon: icon5,
    heading: 'Testing & Refinement',
    duration: 'Duration: 1-2 weeks before launch',
    whatHappens: 'Thorough testing across devices and browsers, user acceptance testing, performance optimizations, and final adjustments based on your feedback.',
    outcome: '→ Polished, production-ready solution with all major bugs eliminated.',
  },
  {
    icon: icon6,
    heading: 'Launch & Delivery',
    duration: 'Duration: Launch day + 1 week',
    whatHappens: 'Strategic launch with monitoring, documentation & training provided, handoff of all files or credentials, and immediate transfer to your team.',
    outcome: '→ Your solution is live and working, and your team knows how to manage it.',
  },
  {
    icon: icon7,
    heading: 'Ongoing Support (OPTIONAL)',
    duration: 'Duration: Ongoing (optional)',
    whatHappens: 'Continuous updates available, technical support for questions, performance monitoring, and iterative improvements based on user data.',
    outcome: '→ Your solution stays current and optimized with a trusted partner for growth.',
  },
];

// Sticky top values per card
const stickyTops = [-50, 120, 140, 160, 180, 200, 220];

function WorkWith() {
  // Track which card is open on mobile
  const [openIndex, setOpenIndex] = useState(0);

  const handleCardClick = (i) => {
    setOpenIndex(openIndex === i ? -1 : i);
  };

  return (
    <>
      {/* HOW WE WORK WITH YOU */}
      <section className="work-process-section">
        <div className="work-process-container">
          <h2 className="work-heading">How We Work With You</h2>
          <p className="work-subtext">Transparent. Collaborative. Results-Driven.</p>
          <div className="work-tags">
            <span className="work-tag">No surprises</span>
            <span className="work-tag">No jargon</span>
            <span className="work-tag-text">Just a clear path from idea to implementation.</span>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="process-steps-section" id="process">
        <div className="process-steps-container">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`process-step-card sticky-card${openIndex === i ? ' step-open' : ''}`}
              style={{ top: `${stickyTops[i]}px`, zIndex: i + 1 }}
              onClick={() => handleCardClick(i)}
            >
              {/* Icon */}
              <div className="step-icon-box">
                <img src={step.icon} alt={step.heading} />
              </div>

              {/* Content */}
              <div className="step-content">
                {/* Header row — always visible */}
                <div className="step-header-row">
                  <div>
                    <h3 className="step-heading">{step.heading}</h3>
                    <p className="step-duration">{step.duration}</p>
                  </div>
                  {/* Mobile toggle arrow */}
                 
                </div>

                {/* Body — always visible on desktop, toggle on mobile */}
                <div className="step-body">
                  <h4 className="step-label">What Happens:</h4>
                  <p className="step-text">{step.whatHappens}</p>
                  <h4 className="step-label">Outcome:</h4>
                  <p className="step-text">{step.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* READY CTA */}
      <section className="ready-cta-section">
        <div className="ready-cta-container">
          <h2 className="ready-cta-heading">Ready To Get Started? Step 1 Is Simple:</h2>
          <a href="https://calendly.com/sofcodtec/quick-discovery-call" className="ready-cta-btn">SCHEDULE YOUR FREE MEETING</a>
        </div>
      </section>
    </>
  );
}

export default WorkWith;