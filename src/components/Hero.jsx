import '../assets/css/Hero.css';

import s1 from '../assets/images/s1.png';
import s2 from '../assets/images/s2.png';
import s3 from '../assets/images/s3.png';
import s4 from '../assets/images/s4.png';
import s5 from '../assets/images/s5.png';
import s6 from '../assets/images/s6.png';
import { useEffect, useRef } from 'react';

const carouselImages = [s1, s2, s3, s4, s5, s6];

function Hero() {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    function onScroll() {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        track.style.animationPlayState = 'running';
      } else {
        track.style.animationPlayState = 'paused';
        track.style.transform = 'translateX(0)';
      }
    }

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">

          {/* 1. Subtitle */}
          <h3 className="hero-subtitle">We Don't Sell Solutions.</h3>

          {/* 2. Heading */}
          <h1 className="hero-title">
            We Understand Your
            Business First.
          </h1>

          {/* 3. Text */}
          <p className="hero-text">
            We're a digital solutions studio specializing in design, development, and AI integration.
            But before we build anything, we need to understand everything—your goals, your users,
            your challenges. That's why we start with listening, not selling.
          </p>

          {/* 4. Feature Boxes — Desktop: yahan, Mobile: CSS se order change */}
          <div className="hero-features hero-features--desktop">
            <div className="feature-box">
              <h4>No Sales Pitch</h4>
              <p>We focus on understanding your needs</p>
            </div>
            <div className="feature-box">
              <h4>Free Consultation</h4>
              <p>An opportunity to discuss your goals</p>
            </div>
            <div className="feature-box">
              <h4>100% Confidential</h4>
              <p>Your ideas and information are safe with us</p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Carousel */}
      <section className="carousel-section" ref={sectionRef}>
        <div className="carousel-wrapper">
          <div className="carousel-track" ref={trackRef}>
            {carouselImages.map((img, i) => (
              <div className="carousel-card" key={`orig-${i}`}>
                <img src={img} alt={`slide ${i + 1}`} />
              </div>
            ))}
            {carouselImages.map((img, i) => (
              <div className="carousel-card" key={`dup-${i}`}>
                <img src={img} alt={`slide-dup ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* 6. Feature Boxes — Mobile only: slider ke neeche dark bg mein */}
        <div className="hero-features hero-features--mobile">
          <div className="feature-box">
            <h4>No Sales<br/> Pitch</h4>
            <p>We focus on understanding your needs</p>
          </div>
          <div className="feature-box">
            <h4>Free Consultation</h4>
            <p>An opportunity to discuss your goals</p>
          </div>
          <div className="feature-box">
            <h4>100% Confidential</h4>
            <p>Your ideas and information are safe with us</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;