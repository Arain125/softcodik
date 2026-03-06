import "../assets/css/Footer.css";
import logo from "../assets/images/flogo.png";

import facebookIcon from "../assets/images/ff.svg";
import instagramIcon from "../assets/images/inta.svg";
import linkedinIcon from "../assets/images/linkdin.svg";
import twitter from "../assets/images/twitter.svg";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Top Grid */}
        <div className="footer-grid">

          {/* Logo + Description */}
          <div className="footer-col footer-brand">
            <img src={logo} alt="SOFCODTEC" className="footer-logo" />
            <p>
              Building digital solutions that solve real problems.
            </p>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Services</h4>
            <ul>
              <li>Logo Design & Branding</li>
              <li>Product Design (UX/UI)</li>
              <li>Web Engineering</li>
              <li>No & Low Code Development</li>
              <li>App Engineering</li>
              <li>AI Apps & Integrations</li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul>
              <li>Our Process</li>
              <li>Testimonials</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Get Started */}
          <div className="footer-col">
            <h4 className="footer-heading">Get Started</h4>
            <p className="footer-small-text">
              Ready to transform your business?
              <br />
              Book a free consultation today.
            </p>
            <a href="#" className="footer-btn">
              BOOK FREE CONSULTATION
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 SOFCODTEC. All rights reserved.</p>

          <div className="footer-socials">
            <img src={facebookIcon} alt="Facebook" />
            <img src={instagramIcon} alt="Instagram" />
            <img src={linkedinIcon} alt="LinkedIn" />
            <img src={twitter} alt="Twitter" />
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;