import { Code, User, Briefcase, ShoppingCart, Layout, Zap, Gamepad2, MessageSquare, Check, ArrowRight } from 'lucide-react';
import styles from './Services.module.css';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { siteSettings } from '../config/siteSettings';

const iconMap = {
  Code: <Code size={32} />,
  User: <User size={32} />,
  Briefcase: <Briefcase size={32} />,
  ShoppingCart: <ShoppingCart size={32} />,
  Layout: <Layout size={32} />,
  Zap: <Zap size={32} />,
  Gamepad2: <Gamepad2 size={32} />,
  MessageSquare: <MessageSquare size={32} />
};

const timelineSteps = [
  { id: '01', title: 'Tell Us Your Idea', desc: 'Reach out with your requirements and vision.' },
  { id: '02', title: 'Planning & Design', desc: 'We wireframe and design the UI/UX for your approval.' },
  { id: '03', title: 'Development', desc: 'Writing clean, modern, and optimized code.' },
  { id: '04', title: 'Testing', desc: 'Rigorous testing across devices and browsers.' },
  { id: '05', title: 'Launch', desc: 'Deploying your digital experience to the world.' },
  { id: '06', title: 'Support', desc: 'Ongoing maintenance and technical support.' }
];

const Services = () => {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <header className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.title}>Our <span className="text-gradient-accent">Services</span></h1>
          <p className={styles.subtitle}>
            Comprehensive digital solutions tailored for your success. We combine stunning design with robust engineering.
          </p>
        </div>
      </header>

      {/* Services Grid */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.servicesGrid}>
            {siteSettings.services.map((service) => (
              <GlassCard key={service.id}>
                <div className={styles.serviceIcon}>
                  {iconMap[service.icon]}
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
                <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                  <Button variant="outline" to="/contact" style={{ width: '100%' }}>
                    Request Service
                  </Button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className={styles.timelineSection}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>How We Work</h2>
            <p style={{ color: 'var(--text-muted)' }}>A streamlined process to ensure project success.</p>
          </div>
          
          <div className={styles.timeline}>
            {timelineSteps.map((step) => (
              <div key={step.id} className={styles.timelineStep}>
                <div className={styles.stepNum}>{step.id}</div>
                <h4 className={styles.stepTitle}>{step.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Transparent Pricing</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              Invest in a premium digital presence. Choose a starting point that fits your needs.
            </p>
          </div>

          <div className={styles.pricingGrid}>
            <GlassCard className={styles.pricingCard}>
              <h3 className={styles.priceTitle}>{siteSettings.pricing.starter.title}</h3>
              <div className={styles.priceAmount}>{siteSettings.pricing.starter.price}</div>
              <p className={styles.priceDesc}>{siteSettings.pricing.starter.description}</p>
              <ul className={styles.featuresList}>
                {siteSettings.pricing.starter.features.map((feature, i) => (
                  <li key={i}><Check size={18} color="var(--accent-primary)" /> {feature}</li>
                ))}
              </ul>
              <Button variant="outline" to="/contact" style={{ width: '100%' }}>Get Started</Button>
            </GlassCard>

            <GlassCard className={`${styles.pricingCard} ${styles.featured}`}>
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', background: 'var(--accent-primary)', padding: '0.2rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>RECOMMENDED</div>
              <h3 className={styles.priceTitle}>{siteSettings.pricing.professional.title}</h3>
              <div className={styles.priceAmount}>{siteSettings.pricing.professional.price}</div>
              <p className={styles.priceDesc}>{siteSettings.pricing.professional.description}</p>
              <ul className={styles.featuresList}>
                {siteSettings.pricing.professional.features.map((feature, i) => (
                  <li key={i}><Check size={18} color="var(--accent-primary)" /> {feature}</li>
                ))}
              </ul>
              <Button variant="primary" to="/contact" style={{ width: '100%' }}>Get Started</Button>
            </GlassCard>

            <GlassCard className={styles.pricingCard}>
              <h3 className={styles.priceTitle}>{siteSettings.pricing.premium.title}</h3>
              <div className={styles.priceAmount}>{siteSettings.pricing.premium.price}</div>
              <p className={styles.priceDesc}>{siteSettings.pricing.premium.description}</p>
              <ul className={styles.featuresList}>
                {siteSettings.pricing.premium.features.map((feature, i) => (
                  <li key={i}><Check size={18} color="var(--accent-primary)" /> {feature}</li>
                ))}
              </ul>
              <Button variant="outline" to="/contact" style={{ width: '100%' }}>Get Started</Button>
            </GlassCard>
          </div>
          
          <p className={styles.disclaimer}>* Final pricing depends on specific project requirements and scope.</p>
        </div>
      </section>
    </div>
  );
};

export default Services;
