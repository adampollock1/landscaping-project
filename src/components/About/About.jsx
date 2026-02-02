import { motion } from 'framer-motion';
import { Award, Users, Clock, ThumbsUp } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import './About.css';

const stats = [
  { icon: Clock, value: '15+', label: 'Years of Experience' },
  { icon: Users, value: '500+', label: 'Happy Clients' },
  { icon: Award, value: '50+', label: 'Awards Won' },
  { icon: ThumbsUp, value: '100%', label: 'Satisfaction Rate' },
];

const About = () => {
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

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          {/* Image Column */}
          <motion.div 
            className="about-image-column"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=800&fit=crop"
                alt="Professional landscaper at work"
                className="about-image-main"
              />
              <div className="about-image-accent" />
            </div>
            
            <motion.div 
              className="about-experience-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <span className="experience-number">15+</span>
              <span className="experience-text">Years of<br />Excellence</span>
            </motion.div>
          </motion.div>

          {/* Content Column */}
          <motion.div 
            className="about-content-column"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SectionHeader
              tagline="About Us"
              title="Passionate About Creating Beautiful Outdoor Spaces"
              align="left"
            />

            <div className="about-text">
              <p>
                At Verdant Landscapes, we believe that exceptional outdoor spaces are born from 
                a perfect blend of artistry, expertise, and genuine passion for nature. For over 
                fifteen years, we've been transforming gardens and grounds across London and 
                the Home Counties.
              </p>
              <p>
                Our team of skilled horticulturists, landscape designers, and grounds professionals 
                brings decades of combined experience to every project. Whether you're dreaming of 
                a peaceful garden retreat, need reliable commercial grounds maintenance, or want 
                to breathe new life into a neglected space, we have the skills and dedication to 
                make it happen.
              </p>
              <p>
                We take pride in our attention to detail, sustainable practices, and commitment 
                to exceeding expectations. Every garden tells a story – let us help you tell yours.
              </p>
            </div>

            <div className="about-features">
              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <span>Fully Insured & Certified</span>
              </div>
              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <span>Sustainable Practices</span>
              </div>
              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <span>Free Consultations</span>
              </div>
              <div className="about-feature">
                <div className="feature-icon">✓</div>
                <span>Competitive Pricing</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              size="medium"
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
            >
              Get in Touch
            </Button>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div 
          className="about-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              className="about-stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="stat-icon-wrapper">
                <stat.icon size={24} />
              </div>
              <div className="stat-content">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
