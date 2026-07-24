import { useEffect, useState, useMemo, useRef } from 'react';
import styles from './HeroBackground.module.css';

const generateStarField = (count, color = '#ffffff') => {
  let shadow = '';
  for (let i = 0; i < count; i++) {
    const x = Math.floor(Math.random() * 2000);
    const y = Math.floor(Math.random() * 2000);
    shadow += `${x}px ${y}px ${color}${i < count - 1 ? ', ' : ''}`;
  }
  return shadow;
};

const HeroBackground = () => {
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef(null);
  const parallaxRef = useRef(null);
  
  // Fast mouse tracking using refs
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const requestRef = useRef(null);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e) => {
      if (isMobile || prefersReducedMotion) return;
      targetPos.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPos.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const updateParallax = () => {
      // Fast lerp (0.8) for precise, snappy parallax that isn't floaty
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.8;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.8;

      if (parallaxRef.current) {
        // Very subtle movement distance so it feels elegant, not nauseating
        const xOffset = -currentPos.current.x * 15;
        const yOffset = -currentPos.current.y * 15;
        parallaxRef.current.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
      }
      
      requestRef.current = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    if (!isMobile && !prefersReducedMotion) {
      requestRef.current = requestAnimationFrame(updateParallax);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isMobile, prefersReducedMotion]);

  // Deep Layered Star Fields
  const distantStarsShadow = useMemo(() => generateStarField(isMobile ? 150 : 600, 'rgba(255, 255, 255, 0.2)'), [isMobile]);
  const midStarsShadow = useMemo(() => generateStarField(isMobile ? 75 : 250, 'rgba(6, 182, 212, 0.4)'), [isMobile]);
  const closeStarsShadow = useMemo(() => generateStarField(isMobile ? 25 : 100, 'rgba(255, 255, 255, 0.8)'), [isMobile]);

  // Diverse Shooting Stars
  const shootingStars = useMemo(() => {
    if (prefersReducedMotion) return [];
    
    const count = isMobile ? 3 : 8;
    return Array.from({ length: count }).map((_, i) => {
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      // Diverse lengths and speeds
      const length = Math.random() > 0.8 ? (200 + Math.random() * 300) : (50 + Math.random() * 100);
      const duration = Math.random() > 0.8 ? (4 + Math.random() * 4) : (1 + Math.random() * 2);
      const delay = Math.random() * 15; // Random delays to prevent looping feeling
      const opacity = Math.random() > 0.8 ? 1 : (0.2 + Math.random() * 0.4);
      const thickness = Math.random() > 0.9 ? 2 : 1;
      const colorType = Math.random();
      const color = colorType > 0.8 ? 'rgba(255, 255, 255, 1)' : (colorType > 0.4 ? 'rgba(6, 182, 212, 0.8)' : 'rgba(59, 130, 246, 0.6)');
      
      return (
        <div 
          key={i} 
          className={styles.shootingStar}
          style={{
            top: `${top}%`,
            left: `${left}%`,
            width: `${length}px`,
            height: `${thickness}px`,
            background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            '--star-opacity': opacity,
            '--travel-dist': '150vw',
            filter: `drop-shadow(0 0 5px ${color})`
          }}
        />
      );
    });
  }, [isMobile, prefersReducedMotion]);

  // Cinematic scroll fade
  const scrollBlur = Math.min((scrollY / 600) * 24, 24); 
  const scrollOpacity = Math.max(1 - (scrollY / 800), 0.2); // Fade stars slightly on scroll

  return (
    <div className={styles.heroBackground} ref={containerRef}>
      
      {/* Edge Vignette for cinematic contrast */}
      <div className={styles.vignette} />

      {/* Parallax Container */}
      <div className={styles.parallaxContainer} ref={parallaxRef} style={{ opacity: scrollOpacity }}>
        
        {/* Cosmic Dust / Nebula */}
        <div className={styles.nebulaLayer}>
          <div className={`${styles.nebula} ${styles.nebula1}`} />
          <div className={`${styles.nebula} ${styles.nebula2}`} />
          <div className={`${styles.nebula} ${styles.nebula3}`} />
        </div>

        {/* Deep Stars */}
        <div className={styles.starsContainer}>
          <div 
            className={styles.distantStars}
            style={{ width: '1px', height: '1px', boxShadow: distantStarsShadow }}
          />
        </div>

        {/* Mid Stars */}
        <div className={styles.starsContainer}>
          <div 
            className={styles.midStars}
            style={{ width: '2px', height: '2px', boxShadow: midStarsShadow }}
          />
        </div>
        
        {/* Close Stars (Slightly larger, faster parallax natively via CSS structure) */}
        <div className={styles.starsContainer} style={{ transform: 'scale(1.05)' }}>
          <div 
            className={styles.closeStars}
            style={{ width: '3px', height: '3px', boxShadow: closeStarsShadow }}
          />
        </div>

        {/* Diverse Shooting Stars */}
        <div className={styles.shootingStarsContainer}>
          {shootingStars}
        </div>
      </div>

      {/* Instant Mouse Background Glow (Follows global variables) */}
      {!isMobile && (
        <div className={styles.mouseAmbientGlow} />
      )}

      {/* Bottom fade gradient that blurs the stars as you scroll */}
      <div 
        className={styles.scrollFade}
        style={{ '--scroll-blur': `${scrollBlur}px` }}
      />
    </div>
  );
};

export default HeroBackground;
