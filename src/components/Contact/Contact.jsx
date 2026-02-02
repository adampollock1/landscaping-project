import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import './Contact.css';

const services = [
  { value: '', label: 'Select a service...' },
  { value: 'ground-clearance', label: 'Ground Clearance' },
  { value: 'soft-landscaping', label: 'Soft Landscaping' },
  { value: 'leaf-clearance', label: 'Leaf Clearance' },
  { value: 'lawn-maintenance', label: 'Lawn Maintenance' },
  { value: 'grounds-maintenance', label: 'Grounds Maintenance' },
  { value: 'garden-design', label: 'Garden Design' },
  { value: 'other', label: 'Other / Multiple Services' },
];

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '020 1234 5678',
    href: 'tel:+442012345678'
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@verdantlandscapes.co.uk',
    href: 'mailto:hello@verdantlandscapes.co.uk'
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Garden Lane, London, SW1A 1AA',
    href: '#'
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon-Fri: 8am-6pm, Sat: 9am-4pm',
    href: null
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email';
        return '';
      case 'phone':
        if (value && !/^[\d\s+()-]{10,}$/.test(value)) {
          return 'Please enter a valid phone number';
        }
        return '';
      case 'service':
        if (!value) return 'Please select a service';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <SectionHeader
          tagline="Get in Touch"
          title="Let's Create Something Beautiful"
          description="Ready to transform your outdoor space? Contact us for a free consultation and quote. We'd love to hear about your project."
        />

        <div className="contact-grid">
          {/* Contact Form */}
          <motion.div 
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  className="form-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <div className="success-icon">
                    <CheckCircle size={64} />
                  </div>
                  <h3>Thank You!</h3>
                  <p>Your message has been sent successfully. We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form 
                  className="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-row">
                    <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="John Smith"
                      />
                      {errors.name && (
                        <span className="error-message">
                          <AlertCircle size={14} />
                          {errors.name}
                        </span>
                      )}
                    </div>
                    
                    <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <span className="error-message">
                          <AlertCircle size={14} />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="020 1234 5678"
                      />
                      {errors.phone && (
                        <span className="error-message">
                          <AlertCircle size={14} />
                          {errors.phone}
                        </span>
                      )}
                    </div>
                    
                    <div className={`form-group ${errors.service ? 'has-error' : ''}`}>
                      <label htmlFor="service">Service Interest *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      >
                        {services.map(service => (
                          <option key={service.value} value={service.value}>
                            {service.label}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span className="error-message">
                          <AlertCircle size={14} />
                          {errors.service}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                    <label htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell us about your project..."
                      rows={5}
                    />
                    {errors.message && (
                      <span className="error-message">
                        <AlertCircle size={14} />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="large"
                    disabled={isSubmitting}
                    icon={<Send size={18} />}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="info-card">
              <h3>Contact Information</h3>
              <p>Have questions? Get in touch with our friendly team. We're here to help with any landscaping needs.</p>
              
              <div className="info-list">
                {contactInfo.map((info, index) => (
                  <div key={index} className="info-item">
                    <div className="info-icon">
                      <info.icon size={20} />
                    </div>
                    <div className="info-content">
                      <span className="info-label">{info.label}</span>
                      {info.href ? (
                        <a href={info.href} className="info-value">
                          {info.value}
                        </a>
                      ) : (
                        <span className="info-value">{info.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="map-wrapper">
              <div className="map-placeholder">
                <MapPin size={48} />
                <span>Interactive Map</span>
                <p>Serving London & the Home Counties</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
