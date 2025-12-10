import React from 'react';
import { useStore, THEMES } from '../store';

const UIOverlay: React.FC = () => {
  const store = useStore();

  if (store.gameStarted) {
    // Minimal In-Game UI (Just a button to go back or indicator)
    return (
      <div className="absolute top-4 left-4 z-10">
        <button 
          onClick={() => store.setGameStarted(false)}
          className="text-amber-500/50 hover:text-amber-400 text-xs font-serif tracking-widest border border-amber-500/30 px-3 py-1 rounded-full transition-all"
        >
          SETTINGS
        </button>
      </div>
    );
  }

  // Full Screen Intro / Settings UI
  return (
    <div className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-6 backdrop-blur-md overflow-y-auto">
      <div className="max-w-md w-full border border-amber-500/30 bg-black/50 p-8 rounded-2xl shadow-[0_0_50px_rgba(255,215,0,0.1)]">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-serif text-amber-400 mb-2 drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
            Merry Christmas
          </h1>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent my-4" />
          <p className="text-amber-200/60 font-serif italic text-sm tracking-widest">
            Interactive Particle Experience
          </p>
        </div>

        {/* Instructions (Chinese) */}
        <div className="grid grid-cols-2 gap-4 mb-10 text-center">
            <div className="p-4 border border-amber-900/50 rounded-lg bg-amber-950/20">
                <div className="text-2xl mb-2">✊</div>
                <h3 className="text-amber-400 font-serif font-bold mb-1">握拳</h3>
                <p className="text-amber-200/50 text-xs">汇聚成树 · 显现祝福</p>
            </div>
            <div className="p-4 border border-amber-900/50 rounded-lg bg-amber-950/20">
                <div className="text-2xl mb-2">🖐️</div>
                <h3 className="text-amber-400 font-serif font-bold mb-1">张手</h3>
                <p className="text-amber-200/50 text-xs">释放银河 · 漫天星光</p>
            </div>
        </div>

        {/* Controls */}
        <div className="space-y-6 mb-10">
          
          {/* THEME SELECTOR */}
          <div>
            <label className="block text-xs uppercase text-amber-500/60 mb-3 font-serif tracking-widest text-center">Color Palette</label>
            <div className="flex justify-center space-x-3">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => store.setTheme(theme.id)}
                  className={`w-10 h-10 rounded-full border-2 transition-all duration-300 transform hover:scale-110 ${
                    store.currentTheme.id === theme.id 
                    ? 'border-amber-400 shadow-[0_0_15px_rgba(255,215,0,0.5)] scale-110' 
                    : 'border-transparent opacity-40 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: theme.colors.primary }}
                  title={theme.name}
                />
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-5 px-4">
            {/* Halo Brightness */}
            <div>
               <div className="flex justify-between mb-2 font-serif">
                <label className="text-xs text-amber-300/60">Light Brightness</label>
                <span className="text-xs text-amber-400">{store.haloBrightness.toFixed(1)}</span>
              </div>
              <input 
                type="range" min="0.5" max="3.0" step="0.1"
                value={store.haloBrightness} 
                onChange={(e) => store.setHaloBrightness(parseFloat(e.target.value))}
                className="w-full h-1 bg-amber-900/30 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-amber-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,215,0,0.8)]"
              />
            </div>

            {/* Flow Speed */}
            <div>
              <div className="flex justify-between mb-2 font-serif">
                <label className="text-xs text-amber-300/60">Galaxy Flow</label>
                <span className="text-xs text-amber-400">{store.flowSpeed.toFixed(1)}</span>
              </div>
              <input 
                type="range" min="0.0" max="2.0" step="0.1" 
                value={store.flowSpeed} 
                onChange={(e) => store.setFlowSpeed(parseFloat(e.target.value))}
                className="w-full h-1 bg-amber-900/30 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-amber-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,215,0,0.8)]"
              />
            </div>

            {/* Sensitivity */}
            <div>
              <div className="flex justify-between mb-2 font-serif">
                <label className="text-xs text-amber-300/60">Sensitivity</label>
                <span className="text-xs text-amber-400">{store.lerpSpeed.toFixed(2)}</span>
              </div>
              <input 
                type="range" min="0.01" max="0.2" step="0.01" 
                value={store.lerpSpeed} 
                onChange={(e) => store.setLerpSpeed(parseFloat(e.target.value))}
                className="w-full h-1 bg-amber-900/30 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-amber-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,215,0,0.8)]"
              />
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button 
          onClick={() => store.setGameStarted(true)}
          className="w-full py-4 bg-gradient-to-r from-amber-600 to-yellow-500 rounded-lg text-black font-serif font-bold text-lg tracking-widest hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(255,215,0,0.4)]"
        >
          START EXPERIENCE
        </button>

      </div>
      
      <div className="mt-8 text-amber-500/20 text-[10px] font-serif uppercase tracking-[0.2em]">
        Webcam Required
      </div>
    </div>
  );
};

export default UIOverlay;