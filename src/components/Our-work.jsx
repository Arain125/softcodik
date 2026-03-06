import '../assets/css/Our-work.css';
import { useState, useEffect } from 'react';

import p1 from '../assets/images/p1.png';
import p2 from '../assets/images/p2.png';
import p3 from '../assets/images/p3.png';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.png';
import p6 from '../assets/images/p6.png';
import p7 from '../assets/images/p7.jpg';
import p8 from '../assets/images/p8.jpg';

const slides = [
  {
    heading: 'Loogo.io – Leveraging AI to Create Stunning Logos',
    tags: ['Research & Strategy', 'Product Design', 'User-Centered Design', 'Figma'],
    mockup: p2,
    secondary: p1,
    description: 'The goal of this project was to create an easy-to-use web app for logo design, aimed at startups and small businesses. The platform offers an intuitive interface for users with no design experience. We handled the entire process, from research and wireframing to UX/UI design and development. Loogo.io is built using HTML, CSS, JavaScript, jQuery, and PHP for a responsive, seamless user experience.',
  },
  {
    heading: 'The Berghuis & Hunt',
    tags: ['Research & Strategy', 'Website Design', 'User-Centered Design', 'Figma'],
    mockup: p3,
    secondary: p4,
    description: 'The goal of this NLP project is to achieve real-life aims at providing capital-fund and project-related solutions, innovation and expertise from inception to delivery. The transformation of the target vision into reality through efficient coordination, delivering exceptional standards while keeping a firm fix for real-time risk.',
  },
  {
    heading: 'Pocket Finance Complete Brand Identity & App Design',
    tags: ['Research & Strategy', 'Mobile App', 'User-Centered Design', 'Figma'],
    mockup: p5,
    secondary: p6,
    description: 'Pocket Finance is a modern fintech solution designed to simplify personal finance management. The brand identity embodies trust, security, and innovation from the color scheme to typography. We developed a cohesive brand language that feels accessible for everyday users.',
  },
  {
    heading: 'Pocket Finance Complete Brand Identity & App Design',
    tags: ['Research & Strategy', 'Mobile App', 'User-Centered Design', 'Figma'],
    mockup: p7,
    secondary: p8,
    description: 'The app offers you an exciting way to save money and avoid a financial hangover. Easily organize your budget, set spending limits for different categories, and get insights into your habits. With an intuitive interface and AI-driven recommendations, you have all the tools you need to save smarter.',
  },
];

// SVG arrows
const PrevArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M15 18L9 12L15 6" stroke="#1C4332" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const NextArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M9 18L15 12L9 6" stroke="#1C4332" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

function OurWork() {
  const [current, setCurrent] = useState(0);

  const changeSlide = (direction) => {
    setCurrent(prev => {
      const next = prev + direction;
      if (next >= slides.length) return 0;
      if (next < 0) return slides.length - 1;
      return next;
    });
  };

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="portfolio-section" id="our-work">
      <div className="portfolio-container">
        <h2 className="portfolio-heading">Our Work Speaks For Itself</h2>
        <p className="portfolio-subtext">Real projects. Real results. Real businesses we've helped grow.</p>

        <div className="portfolio-slider">
          <div className="portfolio-slide active">

            {/* Heading + Navigation */}
            <div className="slide-header">
              <h3 className="slide-heading">{slide.heading}</h3>
              <div className="slide-navigation">
                <button className="slide-arrow prev-slide" onClick={() => changeSlide(-1)}>
                  <PrevArrow />
                </button>
                <button className="slide-arrow next-slide" onClick={() => changeSlide(1)}>
                  <NextArrow />
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="slide-tags">
              {slide.tags.map((tag, i) => (
                <span className="slide-tag" key={i}>{tag}</span>
              ))}
            </div>

            {/* Content */}
            <div className="slide-content">
              <div className="slide-mockup">
                <img src={slide.mockup} alt="Project Mockup" />
              </div>
              <div className="slide-right-column">
                <div className="slide-description-box">
                  <p className="slide-description">{slide.description}</p>
                </div>
                <div className="slide-secondary-img">
                  <img src={slide.secondary} alt="Project Screens" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default OurWork;
