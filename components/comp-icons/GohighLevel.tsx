import React from 'react';

export interface SVGProps {
  size?: number;
  color?: string;
  className?: string;
}

export const GohighLevel: React.FC<SVGProps> = ({ size = 24, color = "currentColor", className = "" }) => {
  return (
    <svg 
      xmlns="http://w3.org" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
};