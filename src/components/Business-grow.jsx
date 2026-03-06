import { useRef, useState, useEffect } from 'react';
import '../assets/css/Business-grow.css';

import i1 from '../assets/images/i1.svg';
import i2 from '../assets/images/i2.svg';
import i3 from '../assets/images/i3.svg';
import i4 from '../assets/images/i4.svg';

import srv1 from '../assets/images/servuce/s1.png';
import srv2 from '../assets/images/servuce/s2.png';
import srv3 from '../assets/images/servuce/s3.png';
import srv4 from '../assets/images/servuce/s4.png';
import srv5 from '../assets/images/servuce/s5.png';
import srv6 from '../assets/images/servuce/s6.png';

import l1 from '../assets/images/l1.png';

const statsData = [
  { icon: i3, target: 150, suffix: '+', title: 'Projects Delivered',  text: 'Websites, apps, and digital products shipped successfully' },
  { icon: i2, target: 95,  suffix: '%', title: 'Client Satisfaction', text: 'Clients who return for additional projects' },
  { icon: i1, target: 50,  suffix: '+', title: 'Businesses Helped',   text: 'From startups to established companies' },
  { icon: i4, target: 24,  suffix: '/7', title: 'Support Available',   text: "We're here when you need us" },
];

const servicesData = [
  {
    img: srv1, title: 'UX/UI Design & Branding',
    preview: 'Creating beautiful, user-friendly designs that reflect your brand',
    expanded: 'We create stunning, user-centered designs that not only look great but also drive engagement and conversions.',
    included: ['User Research & Analysis', 'Wireframing & Prototyping', 'Visual Design & Branding', 'Design System Creation', 'Usability Testing'],
  },
  {
    img: srv2, title: 'Product Design (UXUI)',
    preview: 'Building digital products that users love and businesses need',
    expanded: 'We design complete digital products from concept to launch, ensuring every detail works perfectly.',
    included: ['Product Strategy', 'User Flow Design', 'Interface Design', 'Interactive Prototypes', 'Design Handoff'],
  },
  {
    img: srv3, title: 'Web Development',
    preview: 'Fast, responsive websites built with modern technologies',
    expanded: 'We build fast, secure, and scalable websites using the latest technologies and best practices.',
    included: ['Custom Website Development', 'Responsive Design', 'Performance Optimization', 'SEO Implementation', 'Ongoing Maintenance'],
  },
  {
    img: srv4, title: 'No & Low Code Development',
    preview: 'Quick solutions without sacrificing quality or functionality',
    expanded: 'Fast deployment using powerful no-code and low-code platforms to bring your ideas to life quickly.',
    included: ['Platform Selection', 'Custom Workflows', 'Integration Setup', 'Automation', 'Training & Support'],
  },
  {
    img: srv5, title: 'App Development & Ecommerce',
    preview: 'Mobile and web apps that drive sales and engagement',
    expanded: 'We build powerful mobile and ecommerce solutions that help you reach and sell to your customers.',
    included: ['iOS & Android Development', 'Ecommerce Integration', 'Payment Gateway Setup', 'Shopping Cart Development', 'Analytics & Reporting'],
  },
  {
    img: srv6, title: 'AI Apps & Integration',
    preview: 'Smart solutions powered by artificial intelligence',
    expanded: 'Leverage the power of AI to automate processes, gain insights, and create intelligent applications.',
    included: ['AI Strategy Consulting', 'Custom AI Solutions', 'ChatBot Development', 'Machine Learning Models', 'API Integration'],
  },
];

const logoImages = [l1, l1, l1, l1, l1, l1];

// ===== COUNTER HOOK =====
function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const startTime = Date.now();
          const startValue = 0;
          const endValue = target;

          const animate = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutQuart);
            
            setCount(currentValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(endValue);
            }
          };

          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [target, duration, hasAnimated]);

  return [count, elementRef];
}

// ===== STAT CARD WITH COUNTER =====
function StatCard({ stat }) {
  const [count, ref] = useCounter(stat.target, 2000);

  return (
    <div className="stat-card" ref={ref}>
      <div className="icon-col">
        <div className="icon-box">
          <img src={stat.icon} alt="" />
        </div>
      </div>
      <div className="content-col">
        <h2 className="stat-number">{count}{stat.suffix}</h2>
        <h4 className="stat-title">{stat.title}</h4>
        <p className="stat-text">{stat.text}</p>
      </div>
    </div>
  );
}

// Single Service Card
function ServiceCard({ service }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className="service-card"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onClick={() => setExpanded(p => !p)}
    >
      {/* Image always visible */}
      <img src={service.img} alt={service.title} className="service-image" />
      
      {!expanded ? (
        // Preview state
        <div className="card-preview">
          <h3 className="card-title">{service.title}</h3>
          <p className="card-text">{service.preview}</p>
        </div>
      ) : (
        // Expanded state with full details
        <div className="card-expanded">
          <h3 className="expanded-title">{service.title}</h3>
          <p className="expanded-text">{service.expanded}</p>
          <h4 className="expanded-subheading">What's Included:</h4>
          <p className="expanded-text">
            {service.included.map((item, j) => (
              <span key={j}>• {item}<br /></span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}

function BusinessGrow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40 && currentSlide < servicesData.length - 1) {
      setCurrentSlide(p => p + 1);
    } else if (diff < -40 && currentSlide > 0) {
      setCurrentSlide(p => p - 1);
    }
    touchStartX.current = null;
  };

  return (
    <>
      {/* STATS SECTION - WITH ANIMATED COUNTERS */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-row">
            {statsData.slice(0, 2).map((s, i) => (
              <div className="stats-col" key={i}>
                <StatCard stat={s} />
              </div>
            ))}
          </div>
          <div className="stats-row">
            {statsData.slice(2, 4).map((s, i) => (
              <div className="stats-col" key={i}>
                <StatCard stat={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section" id="services">
        <div className="services-container">
          <h2 className="services-heading">How We Help Your Business Grow</h2>
          <p className="services-subtext">
            We offer a range of services designed to help your business thrive in the digital world
          </p>

          {/* DESKTOP: 3 column grid */}
          <div className="services-grid">
            {servicesData.map((service, i) => (
              <ServiceCard key={i} service={service} />
            ))}
          </div>

          {/* MOBILE: Swipe slider */}
          <div
            className="services-slider"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="services-slider-track"
              style={{ transform: `translateX(calc(-${currentSlide * 100}% - ${currentSlide * 16}px))` }}
            >
              {servicesData.map((service, i) => (
                <div className="services-slider-item" key={i}>
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="services-slider-dots">
              {servicesData.map((_, i) => (
                <span
                  key={i}
                  className={`services-dot${i === currentSlide ? ' services-dot--active' : ''}`}
                  onClick={() => setCurrentSlide(i)}
                />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="service-cta">
            <h2 className="service-cta-heading">Not Sure Which Service You Need?</h2>
            <a href="#" className="service-cta-button">
              BOOK A FREE CONSULTATION. WE'LL HELP YOU FIGURE IT OUT.
            </a>
          </div>

          {/* LOGO CAROUSEL */}
          <div className="logo-carousel-inner">
            <div className="logo-carousel-track">
              {[...logoImages, ...logoImages].map((logo, i) => (
                <div className="logo-item" key={i}>
                  <img src={logo} alt="Partner Logo" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default BusinessGrow;