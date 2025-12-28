import React from 'react';
import { ColorDef } from '../types';

interface ColorCircleProps {
  color: ColorDef;
  isSelected: boolean;
  isDisabled: boolean;
  isShaking: boolean;
  onClick: (color: ColorDef) => void;
}

const ColorCircle: React.FC<ColorCircleProps> = ({ 
  color, 
  isSelected, 
  isDisabled,
  isShaking, 
  onClick 
}) => {
  return (
    <button
      onClick={() => onClick(color)}
      className={`
        group relative w-20 h-20 md:w-24 md:h-24 rounded-full transition-all duration-300 ease-out
        glossy-shadow
        ${isSelected ? 'scale-110 ring-4 ring-white animate-pulse-glow z-10' : 'hover:-translate-y-2 hover:scale-105 z-0'}
        ${isShaking ? 'animate-shake' : ''}
        ${!isSelected && isDisabled ? 'opacity-60 cursor-not-allowed grayscale-[0.3]' : 'cursor-pointer'}
      `}
      style={{ backgroundColor: color.hex }}
      aria-label={`Select ${color.name}`}
      aria-pressed={isSelected}
    >
      {/* 3D Shine Effect */}
      <div className="absolute inset-0 rounded-full glossy-shine opacity-80 pointer-events-none" />
      
      {/* Selection Checkmark Indicator (Subtle) */}
      {isSelected && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg className="w-8 h-8 text-white drop-shadow-md animate-pop" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
};

export default ColorCircle;