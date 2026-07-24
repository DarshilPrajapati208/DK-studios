import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link 
          to="/" 
          className={styles.logo}
          onClick={() => {
            // Only scroll to top if already on home, otherwise router handles it
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <span className={styles.logoText}>DK</span> Studio
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.navLinks}>
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? styles.active : ''}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className={({isActive}) => isActive ? styles.active : ''}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/portfolio" className={({isActive}) => isActive ? styles.active : ''}>
              Portfolio
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({isActive}) => isActive ? styles.active : ''}>
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.isOpen : ''}`}>
        <ul className={styles.mobileNavLinks}>
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? styles.active : ''}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className={({isActive}) => isActive ? styles.active : ''}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/portfolio" className={({isActive}) => isActive ? styles.active : ''}>
              Portfolio
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({isActive}) => isActive ? styles.active : ''}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
