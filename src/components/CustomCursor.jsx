import { useEffect, useState, useRef } from 'react';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  
  // Use refs for positions to avoid triggering re-renders on every mouse move
  const targetPos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  
  const dotRef = useRef(null);
  const followerRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      
      // Update global CSS variables instantly for low-latency lighting effects
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer';
        
      setIsHovering(isClickable);
    };

    const updateCursor = () => {
      // Very fast lerp for the follower (0.6 instead of old 0.15) for high responsiveness
      followerPos.current.x += (targetPos.current.x - followerPos.current.x) * 0.6;
      followerPos.current.y += (targetPos.current.y - followerPos.current.y) * 0.6;
      
      // Instant snap for the dot
      dotPos.current.x = targetPos.current.x;
      dotPos.current.y = targetPos.current.y;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0)`;
      }
      
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${followerPos.current.x}px, ${followerPos.current.y}px, 0)`;
      }
      
      requestRef.current = requestAnimationFrame(updateCursor);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    
    requestRef.current = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      <div 
        ref={dotRef}
        className={styles.cursorDot}
      />
      <div 
        ref={followerRef}
        className={`${styles.cursorFollower} ${isHovering ? styles.hovering : ''}`}
      />
    </>
  );
};

export default CustomCursor;
