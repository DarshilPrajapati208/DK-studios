import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { FaInstagram, FaGithub, FaDiscord } from 'react-icons/fa';
import styles from './Footer.module.css';
import { siteSettings } from '../config/siteSettings';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGlow} />
      <div className={styles.footerGridBackground} />
      
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.footerTop}>
          
          <div className={styles.footerBrand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoText}>DK</span> Studio
            </Link>
            <p className={styles.brandDesc}>
              A premium digital development agency building fast, immersive, and high-performance web experiences.
            </p>
          </div>

          <div className={styles.footerLinksGroup}>
            <div className={styles.footerColumn}>
              <h4 className={styles.columnTitle}>Navigation</h4>
              <ul className={styles.linkList}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4 className={styles.columnTitle}>Social</h4>
              <ul className={styles.linkList}>
                <li>
                  <a href={siteSettings.socials.instagram} target="_blank" rel="noopener noreferrer">
                    <FaInstagram size={16} /> Instagram
                  </a>
                </li>
                <li>
                  <a href={siteSettings.socials.github} target="_blank" rel="noopener noreferrer">
                    <FaGithub size={16} /> GitHub
                  </a>
                </li>
                <li>
                  <a href={siteSettings.socials.discord} target="_blank" rel="noopener noreferrer">
                    <FaDiscord size={16} /> Discord
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4 className={styles.columnTitle}>Contact</h4>
              <ul className={styles.linkList}>
                <li>
                  <a href={`mailto:${siteSettings.contact.email}`} className={styles.contactLink}>
                    <Mail size={16} /> {siteSettings.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} DK Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
