import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services } from '../../data/services';
import SectionHeader from '../ui/SectionHeader';
import './Services.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

const Services = () => {
  return (
    <section id="services" className="services section bg-pattern">
      <div className="container">
        <SectionHeader
          tagline="What We Offer"
          title="Our Professional Services"
          description="From initial design to ongoing maintenance, we provide comprehensive landscaping solutions tailored to your unique needs and vision."
        />

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="service-card"
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="service-card-inner">
                <div className="service-icon">
                  <service.icon size={32} strokeWidth={1.5} />
                </div>
                
                <h3 className="service-title">{service.title}</h3>
                
                <p className="service-description">{service.description}</p>
                
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-bullet" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a href="#contact" className="service-link">
                  <span>Learn More</span>
                  <ArrowRight size={18} />
                </a>
              </div>
              
              <div className="service-card-bg" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="services-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p>
            Need something specific? We offer customized solutions for unique projects.
          </p>
          <a href="#contact" className="cta-link">
            Contact us to discuss your requirements <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
