import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, Mail, MapPin, 
  Facebook, Instagram, Linkedin,
  ArrowUp, Leaf
} from 'lucide-react';
import './Footer.css';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  { label: 'Ground Clearance', href: '#services' },
  { label: 'Soft Landscaping', href: '#services' },
  { label: 'Leaf Clearance', href: '#services' },
  { label: 'Lawn Maintenance', href: '#services' },
  { label: 'Grounds Maintenance', href: '#services' },
  { label: 'Garden Design', href: '#services' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand">
              <a href="#home" className="footer-logo" onClick={(e) => scrollToSection(e, '#home')}>
                <span className="logo-icon">🌿</span>
                <span className="logo-text">
                  <span className="logo-main">Verdant</span>
                  <span className="logo-sub">Landscapes</span>
                </span>
              </a>
              <p className="footer-tagline">
                Cultivating natural beauty since 2009. We transform outdoor spaces 
                into stunning sanctuaries for homes and businesses across London.
              </p>
              <div className="footer-social">
                {socialLinks.map((social) => (
                  <a 
                    key={social.label}
                    href={social.href}
                    className="social-link"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-links">
              <h4>Our Services</h4>
              <ul>
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-contact">
              <h4>Get in Touch</h4>
              <ul>
                <li>
                  <Phone size={16} />
                  <a href="tel:+442012345678">020 1234 5678</a>
                </li>
                <li>
                  <Mail size={16} />
                  <a href="mailto:hello@verdantlandscapes.co.uk">
                    hello@verdantlandscapes.co.uk
                  </a>
                </li>
                <li>
                  <MapPin size={16} />
                  <span>123 Garden Lane<br />London, SW1A 1AA</span>
                </li>
              </ul>
              
              <div className="footer-badge">
                <Leaf size={20} />
                <span>Eco-Friendly Practices</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>© {currentYear} Verdant Landscapes. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            className="scroll-top-btn"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
