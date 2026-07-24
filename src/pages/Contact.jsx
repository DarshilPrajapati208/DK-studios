import { useState } from 'react';
import { Mail, Code, Terminal, Bug, HelpCircle, CreditCard, ChevronDown, CheckCircle, XCircle } from 'lucide-react';
import styles from './Contact.module.css';
import Button from '../components/Button';
import { siteSettings } from '../config/siteSettings';
const supportOptions = [
  { id: 'website', icon: <Code size={24} />, title: 'Website Support', desc: 'Need a new website or redesign?' },
  { id: 'tech', icon: <Terminal size={24} />, title: 'Technical Support', desc: 'Help with hosting, domains or tech.' },
  { id: 'bug', icon: <Bug size={24} />, title: 'Bug Report', desc: 'Report an issue with your current site.' },
  { id: 'payment', icon: <CreditCard size={24} />, title: 'Payment Question', desc: 'Questions about invoices or pricing.' },
  { id: 'general', icon: <HelpCircle size={24} />, title: 'General Question', desc: 'Anything else you want to know.' }
];

const Contact = () => {
  const [selectedSupport, setSelectedSupport] = useState('website');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    business: '',
    budget: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const [openFaq, setOpenFaq] = useState(0);

  const validateForm = () => {
    const newErrors = {};
    if (!formState.name.trim()) newErrors.name = 'Name is required';
    if (!formState.email.trim() || !/^\S+@\S+\.\S+$/.test(formState.email)) newErrors.email = 'Valid email is required';
    if (!formState.description.trim()) newErrors.description = 'Project description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
    // Clear error when user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormState({ name: '', email: '', business: '', budget: '', description: '' });
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <header className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.title}>Let's Build Something <span className="text-gradient-accent">Amazing.</span></h1>
          <p className={styles.subtitle}>
            Have a website idea? Tell DK Studio about your project or get support for an existing one.
          </p>
        </div>
      </header>

      {/* Contact Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.contactGrid}`}>
          
          {/* Support Options */}
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>How can we help?</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
              Select the category that best matches your inquiry so we can route it to the right person.
            </p>
            
            <div className={styles.supportCards}>
              {supportOptions.map(option => (
                <div 
                  key={option.id} 
                  className={`${styles.supportCard} ${selectedSupport === option.id ? styles.selected : ''}`}
                  onClick={() => setSelectedSupport(option.id)}
                >
                  <div className={styles.supportIcon}>{option.icon}</div>
                  <div>
                    <h3 className={styles.supportTitle}>{option.title}</h3>
                    <p className={styles.supportDesc}>{option.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '3rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Direct Contact</h3>
              <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Mail size={18} /> {siteSettings.contact.email}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.contactForm}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Project Request</h3>
            
            {submitStatus === 'success' && (
              <div className={`${styles.statusMessage} ${styles.statusSuccess}`}>
                <CheckCircle size={20} />
                Message sent successfully! We'll get back to you soon.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className={`${styles.statusMessage} ${styles.statusError}`}>
                <XCircle size={20} />
                Something went wrong. Please try again later.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input 
                    type="text" name="name" 
                    value={formState.name} onChange={handleChange}
                    className={`${styles.input} ${errors.name ? styles.error : ''}`} 
                    placeholder="John Doe" 
                  />
                  {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
                </div>
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input 
                    type="email" name="email" 
                    value={formState.email} onChange={handleChange}
                    className={`${styles.input} ${errors.email ? styles.error : ''}`} 
                    placeholder="john@example.com" 
                  />
                  {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
                </div>
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Business / Brand</label>
                  <input 
                    type="text" name="business" 
                    value={formState.business} onChange={handleChange}
                    className={styles.input} 
                    placeholder="Company Name" 
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Service Required</label>
                  <select name="service" className={styles.select} value={selectedSupport} onChange={(e) => setSelectedSupport(e.target.value)}>
                    <option value="website">New Website Development</option>
                    <option value="redesign">Website Redesign</option>
                    <option value="ecommerce">E-Commerce</option>
                    <option value="discord">Discord Setup</option>
                    <option value="other">Other Support</option>
                  </select>
                </div>
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Estimated Budget</label>
                  <select name="budget" className={styles.select} value={formState.budget} onChange={handleChange}>
                    <option value="">Select Budget Range</option>
                    <option value="< ₹5,000">Less than ₹5,000</option>
                    <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
                    <option value="₹15,000 - ₹50,000">₹15,000 - ₹50,000</option>
                    <option value="₹50,000+">₹50,000+</option>
                  </select>
                </div>
                
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Project Description *</label>
                  <textarea 
                    name="description" 
                    value={formState.description} onChange={handleChange}
                    className={`${styles.textarea} ${errors.description ? styles.error : ''}`} 
                    placeholder="Tell us about your project, goals, and requirements..."
                  ></textarea>
                  {errors.description && <span className={styles.errorMsg}>{errors.description}</span>}
                </div>
              </div>
              
              <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isSubmitting}>
                {isSubmitting ? 'SENDING...' : 'SEND PROJECT REQUEST'}
              </Button>
            </form>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--text-muted)' }}>Find answers to common questions about our services.</p>
          </div>

          <div className={styles.faqSection}>
            {siteSettings.faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <button 
                  className={styles.faqQuestion} 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {faq.question}
                  <ChevronDown size={20} className={`${styles.faqIcon} ${openFaq === index ? styles.open : ''}`} />
                </button>
                <div className={`${styles.faqAnswer} ${openFaq === index ? styles.open : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
