import React, { useState, useEffect } from 'react';
import { WARM_COLORS, COOL_COLORS } from './constants';
import { ColorDef } from './types';
import ColorCircle from './components/ColorCircle';
import MixButton from './components/MixButton';
import { mixHexColors } from './utils/colorUtils';

const App: React.FC = () => {
  const [selectedColors, setSelectedColors] = useState<ColorDef[]>([]);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [isMixing, setIsMixing] = useState(false);
  const [mixedColor, setMixedColor] = useState<string | null>(null);

  // Handle color selection logic
  const handleColorClick = (color: ColorDef) => {
    // If already mixing or finished, do nothing
    if (isMixing || mixedColor) return;

    // Check if already selected
    if (selectedColors.find(c => c.id === color.id)) {
      setSelectedColors(selectedColors.filter(c => c.id !== color.id));
      return;
    }

    // Maximum 2 colors
    if (selectedColors.length >= 2) {
      // Trigger shake on the clicked one to indicate error
      setShakingId(color.id);
      setTimeout(() => setShakingId(null), 500);
      return;
    }

    setSelectedColors([...selectedColors, color]);
  };

  const handleMix = () => {
    if (selectedColors.length !== 2) return;
    setIsMixing(true);

    // Calculate mixed color
    const resultHex = mixHexColors(selectedColors[0].hex, selectedColors[1].hex);

    // Animation timing sequence
    setTimeout(() => {
      setMixedColor(resultHex);
      setIsMixing(false);
    }, 2000); // 2 seconds of swirling
  };

  const handleReset = () => {
    setSelectedColors([]);
    setMixedColor(null);
    setIsMixing(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans select-none">
      {/* Split Background */}
      <div className="absolute inset-0 flex">
        <div className="w-1/2 bg-gradient-to-br from-orange-200 via-red-100 to-orange-50" />
        <div className="w-1/2 bg-gradient-to-bl from-sky-200 via-blue-100 to-cyan-50" />
      </div>

      {/* Decorative Texture Overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8) 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6 md:p-8">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-700 drop-shadow-sm tracking-tight">
          Color<span className="text-pink-500">Mixer</span>
        </h1>
        <button 
          onClick={handleReset}
          className="bg-white/80 backdrop-blur-sm hover:bg-white text-slate-600 font-bold py-2 px-4 rounded-xl shadow-sm hover:shadow-md transition-all border-2 border-slate-200 hover:border-slate-300 flex items-center gap-2"
          aria-label="Start Over"
        >
          <span className="text-xl">↺</span> 
          <span className="hidden md:inline">Start Over</span>
        </button>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 container mx-auto px-4 h-[calc(100vh-100px)] flex flex-col justify-center">
        
        {/* If we have a mixed result, show the success view */}
        {mixedColor && !isMixing ? (
          <div className="flex flex-col items-center justify-center animate-pop">
            <div 
              className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl relative glossy-shadow mb-8 animate-float"
              style={{ backgroundColor: mixedColor }}
            >
              <div className="absolute inset-0 rounded-full glossy-shine opacity-90 pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-6xl drop-shadow-lg">✨</span>
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-700 mb-4 animate-pop delay-200">
              Wow!
            </h2>
            <p className="text-xl text-slate-500 mb-8">You made a beautiful new color!</p>
            <button
               onClick={handleReset}
               className="bg-slate-800 text-white text-xl py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform"
            >
              Mix Again!
            </button>
          </div>
        ) : (
          /* Normal Selection View */
          <div className={`flex w-full h-full justify-between items-center transition-opacity duration-500 ${isMixing ? 'opacity-0' : 'opacity-100'}`}>
            
            {/* Left Side: Warm Colors */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 md:gap-8 pr-4">
              <h2 className="text-orange-500 font-bold text-xl md:text-2xl mb-2 opacity-80">WARM</h2>
              <div className="grid grid-cols-2 gap-6 md:gap-10">
                {WARM_COLORS.map((color) => (
                  <ColorCircle
                    key={color.id}
                    color={color}
                    isSelected={selectedColors.some(c => c.id === color.id)}
                    isDisabled={selectedColors.length >= 2 && !selectedColors.some(c => c.id === color.id)}
                    isShaking={shakingId === color.id}
                    onClick={handleColorClick}
                  />
                ))}
              </div>
            </div>

            {/* Divider (Visual only, subtle) */}
            <div className="h-4/5 w-1 bg-gradient-to-b from-transparent via-slate-300/30 to-transparent rounded-full mx-2 hidden md:block" />

            {/* Right Side: Cool Colors */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 md:gap-8 pl-4">
              <h2 className="text-sky-500 font-bold text-xl md:text-2xl mb-2 opacity-80">COOL</h2>
              <div className="grid grid-cols-2 gap-6 md:gap-10">
                {COOL_COLORS.map((color) => (
                  <ColorCircle
                    key={color.id}
                    color={color}
                    isSelected={selectedColors.some(c => c.id === color.id)}
                    isDisabled={selectedColors.length >= 2 && !selectedColors.some(c => c.id === color.id)}
                    isShaking={shakingId === color.id}
                    onClick={handleColorClick}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Animation Overlay */}
        {isMixing && selectedColors.length === 2 && (
          <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
            {/* Particle Effects (Simple divs) */}
            <div className="absolute animate-spin-slow w-[500px] h-[500px] rounded-full border-4 border-dashed border-white/20 opacity-50" />
            
            {/* Color 1 Animation */}
            <div 
              className="absolute w-32 h-32 rounded-full glossy-shadow animate-spin-mix"
              style={{ 
                backgroundColor: selectedColors[0].hex,
                left: '45%', // Offset slightly
                animationDirection: 'normal'
              }}
            />
            {/* Color 2 Animation */}
            <div 
              className="absolute w-32 h-32 rounded-full glossy-shadow animate-spin-mix"
              style={{ 
                backgroundColor: selectedColors[1].hex,
                right: '45%', // Offset slightly
                animationDirection: 'reverse'
              }}
            />
          </div>
        )}

      </main>

      {/* Action Button */}
      <MixButton 
        isVisible={selectedColors.length === 2 && !isMixing && !mixedColor} 
        onClick={handleMix} 
      />
      
      {/* Helper Text */}
      {selectedColors.length < 2 && !mixedColor && (
        <div className="fixed bottom-8 left-0 right-0 text-center pointer-events-none">
          <p className="text-slate-500/70 text-lg font-bold animate-pulse">
            Pick {2 - selectedColors.length} more color{selectedColors.length === 0 ? 's' : ''}!
          </p>
        </div>
      )}
    </div>
  );
};

export default App;