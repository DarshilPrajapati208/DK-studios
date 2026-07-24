import { useRef } from 'react';
import styles from './GlassCard.module.css';

const GlassCard = ({ children, className = '' }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div 
      className={`${styles.card} ${className}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
    >
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
