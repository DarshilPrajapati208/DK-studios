import { useEffect, useState, useMemo } from 'react';
import styles from './IntroAnimation.module.css';

const IntroAnimation = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [mounted, setMounted] = useState(true);
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  useEffect(() => {
    // If reduced motion is preferred, exit almost immediately
    if (prefersReducedMotion) {
      handleSkip();
      return;
    }

    // Auto-complete after 4 seconds (as requested: 0-4s timeline)
    const timer = setTimeout(() => {
      handleSkip();
    }, 4000);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  const handleSkip = () => {
    setIsExiting(true);
    // Wait for exit transition (0.8s) before unmounting
    setTimeout(() => {
      setMounted(false);
      onComplete();
    }, 800);
  };

  // Generate random stars for the background
  const stars = useMemo(() => {
    if (prefersReducedMotion) return [];
    
    const count = isMobile ? 15 : 40;
    return Array.from({ length: count }).map((_, i) => {
      const top = Math.random() * 100; // 0-100%
      const left = Math.random() * 100; // 0-100%
      const length = 50 + Math.random() * 150; // 50-200px
      const duration = 2 + Math.random() * 4; // 2-6s
      const delay = Math.random() * 3; // 0-3s
      const opacity = 0.2 + Math.random() * 0.6;
      const thickness = 1 + Math.random() * 2;
      
      return (
        <div 
          key={i} 
          className={styles.star}
          style={{
            top: `${top}%`,
            left: `${left}%`,
            width: `${length}px`,
            height: `${thickness}px`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            '--star-opacity': opacity,
            '--travel-dist': '100vw'
          }}
        />
      );
    });
  }, [isMobile, prefersReducedMotion]);

  if (!mounted) return null;

  return (
    <div className={`${styles.introContainer} ${isExiting ? styles.exiting : ''}`}>
      <div className={styles.spaceBackground} />
      
      <div className={styles.starsContainer}>
        {stars}
      </div>

      <div className={styles.logoWrapper}>
        <div className={styles.lightSweep} />
        <svg 
          viewBox="0 0 200 100" 
          className={styles.svgLogo}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* D Letter */}
          <path 
            d="M 40 20 L 70 20 C 95 20 95 80 70 80 L 40 80 Z M 55 35 L 55 65 L 65 65 C 75 65 75 35 65 35 Z" 
            className={styles.logoPath}
            fillRule="evenodd"
          />
          {/* K Letter */}
          <path 
            d="M 110 20 L 125 20 L 125 45 L 150 20 L 165 20 L 135 50 L 170 80 L 150 80 L 125 55 L 125 80 L 110 80 Z" 
            className={styles.logoPath}
          />
        </svg>
      </div>

      <button className={styles.skipBtn} onClick={handleSkip}>
        Skip Intro
      </button>
    </div>
  );
};

export default IntroAnimation;
