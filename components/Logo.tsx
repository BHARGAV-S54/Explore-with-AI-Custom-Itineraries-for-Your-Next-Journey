
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="160 250 680 480" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* The Open Book - Background Layer */}
      <path 
        d="M400 350 L750 310 C780 305 810 325 815 355 L815 630 C815 650 805 670 780 675 L420 715 C400 718 385 700 385 680 L385 375 C385 360 392 352 400 350Z" 
        fill="#003D41" 
      />
      
      {/* The Pages Layer */}
      <path 
        d="M405 365 L735 328 C760 325 785 345 788 370 L788 625 C788 640 780 655 760 660 L405 695 L405 365Z" 
        fill="#F5F2E9" 
      />
      
      {/* Inner Book Dividing Line */}
      <path d="M585 345 L585 675" stroke="#003D41" strokeWidth="6" strokeLinecap="round" />

      {/* Magnifying Glass Icon inside Book - Increased stroke for visibility */}
      <circle cx="500" cy="480" r="45" stroke="#003D41" strokeWidth="14" />
      <path d="M535 515 L565 545" stroke="#003D41" strokeWidth="14" strokeLinecap="round" />

      {/* Ticket Icon inside Book */}
      <rect x="630" y="410" width="80" height="120" rx="8" fill="#003D41" transform="rotate(10 670 470)" />
      <path d="M645 470 L695 470" stroke="#F5F2E9" strokeWidth="8" />

      {/* The Suitcase - Main Body */}
      <rect x="180" y="380" width="180" height="280" rx="40" fill="#F39C12" stroke="#003D41" strokeWidth="14" />
      
      {/* Suitcase Handle - Thicker for visibility */}
      <path 
        d="M230 380 L230 310 C230 280 250 260 270 260 C290 260 310 280 310 310 L310 380" 
        stroke="#003D41" 
        strokeWidth="20" 
        strokeLinecap="round" 
      />
      
      {/* Suitcase Wheels */}
      <circle cx="230" cy="670" r="28" fill="#003D41" />
      <circle cx="310" cy="690" r="28" fill="#003D41" />
    </svg>
  );
};

export default Logo;
