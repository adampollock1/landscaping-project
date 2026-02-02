import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import './Hero.css';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const titleWords = ['Cultivating', 'Natural', 'Beauty'];

  return (
    <section id="home" className="hero">
      {/* Parallax Background */}
      <div 
        className="hero-background"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img 
          src="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&h=1080&fit=crop"
          alt="Beautiful landscaped garden"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
      </div>

      {/* Decorative Elements */}
      <div className="hero-decoration hero-decoration-1" />
      <div className="hero-decoration hero-decoration-2" />

      {/* Content */}
      <div className="hero-content">
        <div className="container">
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Sparkles size={16} />
            <span>Award-Winning Landscaping Services</span>
          </motion.div>

          <h1 className="hero-title">
            {titleWords.map((word, index) => (
              <motion.span
                key={word}
                className="hero-title-word"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.4 + index * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                {word}{' '}
              </motion.span>
            ))}
          </h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            Transform your outdoor space into a stunning sanctuary. From bespoke garden 
            design to comprehensive grounds maintenance, we bring nature's finest to your doorstep.
          </motion.p>

          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <Button 
              variant="primary" 
              size="large"
              href="#services"
              onClick={(e) => scrollToSection(e, '#services')}
            >
              Explore Services
            </Button>
            <Button 
              variant="secondary" 
              size="large"
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
            >
              Get Free Quote
            </Button>
          </motion.div>

          <motion.div 
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <div className="hero-stat">
              <span className="hero-stat-number">15+</span>
              <span className="hero-stat-label">Years Experience</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">500+</span>
              <span className="hero-stat-label">Projects Completed</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">100%</span>
              <span className="hero-stat-label">Client Satisfaction</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
      >
        <a 
          href="#about" 
          onClick={(e) => scrollToSection(e, '#about')}
          className="scroll-link"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
