import { useEffect, useState } from 'react';
import { ArrowRight, Code, CheckCircle } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaReact, FaPhp, FaJava, FaNodeJs, FaGithub, FaDatabase } from 'react-icons/fa';
import { SiJavascript } from 'react-icons/si';
import styles from './Home.module.css';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import HeroBackground from '../components/HeroBackground';
import { siteSettings } from '../config/siteSettings';
import { projects } from '../data/projects';
import useScrollReveal from '../hooks/useScrollReveal';

// Reusable animated section wrapper
const RevealSection = ({ children, className, style }) => {
  const revealRef = useScrollReveal();
  return (
    <section ref={revealRef} className={className} style={style}>
      {children}
    </section>
  );
};

const Home = () => {
  // We use this state to sequence the hero text animation
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay to ensure intro sequence handles the mount correctly
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.homeContainer}>
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <HeroBackground />
        
        {/* Floating Glass Tech Badges with parallax */}
        <div className={`${styles.techBadge} ${styles.tech1}`}><FaHtml5 color="#E34F26" /> HTML</div>
        <div className={`${styles.techBadge} ${styles.tech2}`}><FaCss3Alt color="#1572B6" /> CSS</div>
        <div className={`${styles.techBadge} ${styles.tech3}`}><SiJavascript color="#F7DF1E" /> JS</div>
        <div className={`${styles.techBadge} ${styles.tech4}`}><FaReact color="#61DAFB" /> REACT</div>
        <div className={`${styles.techBadge} ${styles.tech5}`}><FaPhp color="#777BB4" /> PHP</div>
        <div className={`${styles.techBadge} ${styles.tech6}`}><FaJava color="#007396" /> JAVA</div>

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <div 
              className={`${styles.premiumBadge} ${mounted ? styles.animateSeq1 : ''}`}
            >
              <span className={styles.pulseDot}>●</span> DK STUDIO — DIGITAL DEVELOPMENT AGENCY
            </div>
            
            <h1 className={styles.headline}>
              <div className={`${styles.headlineLine} ${mounted ? styles.animateSeq2 : ''}`}>WE DESIGN.</div>
              <div className={`${styles.headlineLine} ${mounted ? styles.animateSeq3 : ''}`}>WE CODE.</div>
              <div className={`${styles.headlineLine} ${mounted ? styles.animateSeq4 : ''}`}>
                <span className="text-gradient-accent">WE BUILD DIGITAL EXPERIENCES.</span>
              </div>
            </h1>
            
            <p className={`${styles.subtitle} ${mounted ? styles.animateSeq5 : ''}`}>
              {siteSettings.description} We merge cutting-edge technology with premium glassmorphic aesthetics.
            </p>
            
            <div className={`${styles.heroButtons} ${mounted ? styles.animateSeq6 : ''}`}>
              <Button variant="primary" to="/contact">START A PROJECT</Button>
              <Button variant="outline" to="/portfolio">EXPLORE OUR WORK</Button>
              <Button variant="outline" to="/2">DK SHOPPING</Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <RevealSection className={`section ${styles.aboutSection}`}>
        <div className={`container ${styles.aboutGrid}`}>
          <GlassCard className={styles.aboutMainCard}>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              Redefining Digital Presence
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.2rem', lineHeight: '1.8' }}>
              DK Studio is a premium digital development studio focused on creating modern, fast, and visually stunning digital experiences.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.8' }}>
              We help individuals, creators, businesses, and gaming communities turn ideas into professional, high-performance web platforms built for the future.
            </p>
          </GlassCard>
          
          <div className={styles.aboutStats}>
            <GlassCard className={styles.statCard}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Projects Completed</div>
            </GlassCard>
            <GlassCard className={styles.statCard}>
              <div className={styles.statNumber}>15+</div>
              <div className={styles.statLabel}>Technologies</div>
            </GlassCard>
            <GlassCard className={styles.statCard}>
              <div className={styles.statNumber}>8</div>
              <div className={styles.statLabel}>Core Services</div>
            </GlassCard>
            <GlassCard className={styles.statCard}>
              <div className={styles.statNumber}>100%</div>
              <div className={styles.statLabel}>Client Satisfaction</div>
            </GlassCard>
          </div>
        </div>
      </RevealSection>

      {/* Services Preview */}
      <RevealSection className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>What We Do</h2>
            <p className={styles.sectionSubtitle}>From elegant landing pages to complex web applications, we deliver excellence.</p>
          </div>
          
          <div className={styles.servicesGrid}>
            {siteSettings.services.slice(0, 3).map((service, index) => (
              <GlassCard key={index} className={styles.servicePreviewCard}>
                <Code className={styles.serviceIcon} size={40} strokeWidth={1.5} />
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
                <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                  <Button variant="outline" to="/services" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem', width: '100%' }}>
                    Learn More <ArrowRight size={16} />
                  </Button>
                </div>
              </GlassCard>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Button variant="glass" to="/services" style={{ padding: '1rem 3rem' }}>VIEW ALL SERVICES</Button>
          </div>
        </div>
      </RevealSection>

      {/* Featured Projects Preview */}
      <RevealSection className="section" style={{ background: 'rgba(2, 4, 10, 0.5)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Work</h2>
            <p className={styles.sectionSubtitle}>A glimpse into our latest digital experiences.</p>
          </div>
          
          <div className={styles.projectsPreviewGrid}>
            {projects.filter(p => p.featured).slice(0, 2).map(project => (
              <div key={project.id} className={styles.projectPreviewCard}>
                <div className={styles.browserBar}>
                  <div className={styles.browserDots}>
                    <div className={styles.dotRed}></div>
                    <div className={styles.dotYellow}></div>
                    <div className={styles.dotGreen}></div>
                  </div>
                  <div className={styles.browserUrl}>{new URL(project.live || project.github).hostname}</div>
                </div>
                <div className={styles.projectPreviewImage}>
                  <img src={project.image} alt={project.name} loading="lazy" />
                </div>
                <div className={styles.projectPreviewContent}>
                  <h3>{project.name}</h3>
                  <p>{project.description.substring(0, 100)}...</p>
                  <Button variant="outline" href={project.live || project.github} style={{ padding: '0.5rem 1rem', marginTop: '1.5rem' }}>
                    VIEW PROJECT
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Button variant="primary" to="/portfolio" style={{ padding: '1rem 3rem' }}>VIEW ALL PROJECTS</Button>
          </div>
        </div>
      </RevealSection>

      {/* Technology Stack */}
      <RevealSection className={styles.techStack}>
        <div className="container">
          <div className={styles.techGrid}>
            <div className={styles.techItem}>
              <FaHtml5 size={40} />
              <span>HTML5 / CSS3</span>
            </div>
            <div className={styles.techItem}>
              <SiJavascript size={40} />
              <span>JavaScript</span>
            </div>
            <div className={styles.techItem}>
              <FaReact size={40} />
              <span>React / Next.js</span>
            </div>
            <div className={styles.techItem}>
              <FaNodeJs size={40} />
              <span>Node.js</span>
            </div>
            <div className={styles.techItem}>
              <FaDatabase size={40} />
              <span>MySQL / DB</span>
            </div>
            <div className={styles.techItem}>
              <FaGithub size={40} />
              <span>GitHub</span>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Why Choose Us */}
      <RevealSection className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Why Choose DK Studio</h2>
            <p className={styles.sectionSubtitle}>We don't just build websites, we craft digital masterpieces.</p>
          </div>
          <div className={styles.servicesGrid}>
             <GlassCard className={styles.whyCard}>
                <CheckCircle className={styles.serviceIcon} size={36} strokeWidth={1.5} />
                <h3 className={styles.serviceTitle}>Premium Design</h3>
                <p className={styles.serviceDesc}>We don't do boring. Every website we build features modern aesthetics, immersive animations, and high-end glassmorphic UI.</p>
             </GlassCard>
             <GlassCard className={styles.whyCard}>
                <CheckCircle className={styles.serviceIcon} size={36} strokeWidth={1.5} />
                <h3 className={styles.serviceTitle}>Blazing Fast</h3>
                <p className={styles.serviceDesc}>Optimized for speed and SEO. We ensure your website loads instantly on any device and network without compromising quality.</p>
             </GlassCard>
             <GlassCard className={styles.whyCard}>
                <CheckCircle className={styles.serviceIcon} size={36} strokeWidth={1.5} />
                <h3 className={styles.serviceTitle}>End-to-End Support</h3>
                <p className={styles.serviceDesc}>From planning to deployment and maintenance, we are with you every step of the way to guarantee success.</p>
             </GlassCard>
          </div>
        </div>
      </RevealSection>

      {/* Massive CTA Section */}
      <RevealSection className={styles.finalCtaSection}>
        <div className="container">
          <GlassCard className={styles.ctaCard}>
            <div className={styles.ctaGlow}></div>
            <h2 className={styles.ctaTitle}>
              READY TO BUILD<br/>
              <span className="text-gradient-accent">SOMETHING GREAT?</span>
            </h2>
            <p className={styles.ctaDesc}>
              Let's collaborate to bring your vision to life with world-class design and engineering.
            </p>
            <div className={styles.ctaButtons}>
              <Button variant="primary" to="/contact" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
                START A PROJECT
              </Button>
              <Button variant="outline" to="/contact" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
                CONTACT DK STUDIO
              </Button>
            </div>
          </GlassCard>
        </div>
      </RevealSection>
    </div>
  );
};

export default Home;
