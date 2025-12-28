import React from 'react';

interface MixButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

const MixButton: React.FC<MixButtonProps> = ({ isVisible, onClick }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center z-50 animate-pop">
      <button
        onClick={onClick}
        className="
          relative overflow-hidden
          px-12 py-4 rounded-full
          bg-gradient-to-r from-purple-500 to-pink-500
          text-white text-2xl font-bold tracking-wide
          shadow-lg hover:shadow-2xl hover:scale-105 hover:brightness-110
          transition-all duration-300 transform
          group
        "
      >
        <span className="relative z-10 flex items-center gap-2">
          Mix Them! 
          <span className="group-hover:rotate-180 transition-transform duration-500">✨</span>
        </span>
        
        {/* Shine animation on button */}
        <div className="absolute top-0 -left-full w-full h-full bg-white/20 skew-x-12 group-hover:animate-[shine_1s_ease-in-out_infinite]" />
      </button>
    </div>
  );
};

export default MixButton;