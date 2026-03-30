import { useState, useEffect } from 'react';
import './ScrollToTopButton.css';

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [buttonBottom, setButtonBottom] = useState('2rem');

  const handleScroll = () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollTop = document.documentElement.scrollTop;
    const progress = windowHeight ? (scrollTop / windowHeight) * 100 : 0;
    
    setScrollProgress(progress);
    setIsVisible(scrollTop > 300);

    // Adjust button position to avoid footer overlap
    const footer = document.querySelector('footer');
    if (footer) {
      const footerRect = footer.getBoundingClientRect();
      const buttonHeight = 60; // button size + padding
      const viewportHeight = window.innerHeight;
      
      // If footer is visible in viewport, move button above it
      if (footerRect.top < viewportHeight) {
        const spaceFromBottom = viewportHeight - footerRect.top + 1;
        setButtonBottom(`${spaceFromBottom}px`);
      } else {
        // Back to default when footer is not visible
        setButtonBottom('2rem');
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const circumference = 2 * Math.PI * 45; // radius = 45
  const offset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      className={`scroll-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      style={{ bottom: buttonBottom }}
    >
      <svg width="100" height="100" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="2"
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#16a34a"
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.1s ease' }}
        />
      </svg>
      <span className="arrow-up">↑</span>
    </button>
  );
}

export default ScrollToTopButton;
