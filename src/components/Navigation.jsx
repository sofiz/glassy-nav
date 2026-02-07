import React, { useLayoutEffect, useRef, useState } from 'react'
import { Vaso } from 'vaso'

const defaultIcons = {
  home: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  ),
  search: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
  ),
  notifications: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
    </svg>
  ),
  profile: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
  ),
  scan: (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 4a1 1 0 011-1h4a1 1 0 010 2H5v3a1 1 0 01-2 0V4zM20 4a1 1 0 00-1-1h-4a1 1 0 100 2h3v3a1 1 0 102 0V4zM3 20a1 1 0 001 1h4a1 1 0 100-2H5v-3a1 1 0 10-2 0v4zM20 20a1 1 0 01-1 1h-4a1 1 0 110-2h3v-3a1 1 0 112 0v4zM7 12a1 1 0 011-1h8a1 1 0 110 2H8a1 1 0 01-1-1z" />
    </svg>
  ),
}

const defaultItems = [
  { id: 'home', icon: 'home', label: 'Home' },
  { id: 'notifications', icon: 'notifications', label: 'Alerts' },
  { id: 'scan', icon: 'scan', label: 'Scan', big: true },
  { id: 'search', icon: 'search', label: 'Search' },
  { id: 'profile', icon: 'profile', label: 'Profile' },
]

export default function Navigation({ 
  activeTab, 
  onNavigate, 
  accentColor = '#3b82f6',
  gradientStart = null,
  gradientEnd = null,
  solidBigButton = false,
  items = defaultItems,
  icons = defaultIcons
}) {
  // Items can have a `big: true` property for the center featured button
  const mainItems = items;

  // Create gradient styles from hex color
  const getGradientStyle = (color, solid = false) => {
    // If manual gradient colors are provided, use them
    if (gradientStart && gradientEnd) {
      return {
        background: `linear-gradient(to bottom, ${gradientStart}, ${gradientEnd})`,
      };
    }
    
    // Otherwise use automatic gradient with opacity
    if (solid) {
      return {
        background: `linear-gradient(to bottom, ${color}, ${color}dd)`,
      };
    }
    return {
      background: `linear-gradient(to bottom, ${color}cc, ${color}99)`,
    };
  };

  const navRef = useRef(null);
  const buttonRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, height: '100%', top: 0 });

  // Update pill position when activeTab changes
  useLayoutEffect(() => {
    const updatePillPosition = () => {
      const activeButton = buttonRefs.current[activeTab];
      const navContainer = navRef.current;
      
      if (activeButton && navContainer) {
        const navRect = navContainer.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        
        setPillStyle({
          left: buttonRect.left - navRect.left,
          width: buttonRect.width,
          height: buttonRect.height,
          top: buttonRect.top - navRect.top,
        });
      }
    };

    updatePillPosition();
    
    // Also update on resize
    window.addEventListener('resize', updatePillPosition);
    return () => window.removeEventListener('resize', updatePillPosition);
  }, [activeTab, mainItems.length]);

  const isMainItemActive = mainItems.some(item => item.id === activeTab);
  const activeItem = mainItems.find(item => item.id === activeTab);
  const isBigActive = activeItem?.big;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 flex items-center justify-center">
      
      {/* Main Pill Section */}
      <div className="relative flex-1 h-16">
        {/* Vaso Liquid Layer */}
        <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-sm">
          <React.Suspense fallback={<div className="w-full h-full bg-white/60 backdrop-blur-xl" />}>
            <Vaso
              className="w-full h-full"
              blur={1.6}
              depth={2.0}
              radius={32}
              dispersion={0.3}
            />
          </React.Suspense>
        </div>
        
        {/* Border Overlay */}
        <div className="absolute inset-0 rounded-[2rem] border border-white/40 pointer-events-none" />

        {/* Navigation Container */}
        <nav 
          ref={navRef}
          className="absolute inset-1 flex items-end"
        >
          {/* Animated Active Pill - positioned absolutely within nav */}
          <div 
            className={`absolute overflow-hidden pointer-events-none ${isBigActive ? 'rounded-full' : 'rounded-[2rem]'}`}
            style={{
              left: pillStyle.left,
              width: pillStyle.width,
              height: pillStyle.height,
              top: pillStyle.top,
              opacity: isMainItemActive ? 1 : 0,
              transition: 'left 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s ease, border-radius 0.35s ease',
            }}
          >
            <React.Suspense fallback={<div className="w-full h-full" />}>
              <Vaso
                className="w-full h-full"
                blur={0.5}
                depth={0.1}
                radius={22}
              >
                <div 
                  className="w-full h-full" 
                  style={isBigActive ? getGradientStyle(accentColor, solidBigButton) : { background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.3))' }}
                />
              </Vaso>
            </React.Suspense>
          </div>

          {/* Navigation Buttons */}
          {mainItems.map((item) => {
            const isActive = item.id === activeTab;
            const isBig = item.big;
            
            return (
              <button
                key={item.id}
                ref={(el) => { buttonRefs.current[item.id] = el; }}
                onClick={() => onNavigate(item.id)}
                style={{ 
                  background: 'none', 
                  WebkitTapHighlightColor: 'transparent', 
                  border: 'none',
                  
                }}
                className={`
                  relative flex flex-col items-center justify-center outline-none focus:outline-none
                  ${isBig ? 'w-16 h-16 -mt-4 self-start rounded-full' : 'flex-1 h-full rounded-[2rem]'}
                `}
              >
                {/* Big button background - always visible */}
                {isBig && (
                  <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                    <React.Suspense fallback={<div style={getGradientStyle(accentColor, solidBigButton)} className="w-full h-full" />}>
                      <Vaso
                        className="w-full h-full"
                        blur={0.5}
                        depth={0.1}
                        radius={999}
                      >
                        <div style={getGradientStyle(accentColor, solidBigButton)} className="w-full h-full" />
                      </Vaso>
                    </React.Suspense>
                  </div>
                )}

                {/* Icon */}
                <div 
                  className={`
                    relative z-10 transition-all duration-300 
                    ${isActive ? 'text-white scale-110' : 'text-gray-500'}
                    ${isBig ? 'text-white' : ''}
                  `}
                >
                  {icons[item.icon] || defaultIcons[item.icon]}
                </div>
                
                {/* Text Label */}
                <span 
                  className={`
                    relative z-10 text-[10px] font-semibold mt-0.5
                    transition-colors duration-300
                    ${isActive ? 'text-white' : 'text-gray-500'}
                    ${isBig ? 'text-white' : ''}
                  `}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

    </div>
  );
}
