import styles from './Button.module.css';
import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', to, href, onClick, type = 'button', className = '', ...props }) => {
  const btnClass = `${styles.btn} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={btnClass} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={btnClass} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={btnClass} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
