import React, { useState } from 'react'

import Navigation from './components/Navigation'
import { HomePage, NotificationsPage, ProfilePage, SearchPage } from './pages/Pages'

// Example of how to use Navigation with custom items and icons:
// const customItems = [
//   { id: 'dashboard', icon: 'home', label: 'Dashboard' },
//   { id: 'analytics', icon: 'search', label: 'Analytics' },
//   { id: 'settings', icon: 'scan', label: 'Settings', big: true },
//   { id: 'messages', icon: 'notifications', label: 'Messages' },
//   { id: 'account', icon: 'profile', label: 'Account' },
// ]
// Then pass: <Navigation activeTab={currentPage} onNavigate={setCurrentPage} mainColor={mainColor} items={customItems} />

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [accentColor, setAccentColor] = useState('#3b82f6')
  const [solidBigButton, setSolidBigButton] = useState(false)
  const [useManualGradient, setUseManualGradient] = useState(false)
  const [gradientStart, setGradientStart] = useState('#3b82f6')
  const [gradientEnd, setGradientEnd] = useState('#2563eb')

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage />
      case 'search': return <SearchPage />
      case 'notifications': return <NotificationsPage />
      case 'profile': return <ProfilePage />
      default: return <HomePage />
    }
  }

  return (
    <div className="relative min-h-screen bg-gray-100 overflow-hidden text-gray-900">
      {/* Background blobs for glass effect demonstration */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
      <div className="absolute top-20 right-10 w-64 h-64 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-20 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>
      
      {/* Content wrapper with padding for nav */}
      <div className="relative z-10 transition-opacity duration-300 pb-32">
        {renderPage()}
      </div>

      {/* Color Picker */}
      <div className="fixed top-8 right-4 z-40 bg-white/60 backdrop-blur-lg border border-white/40 rounded-2xl p-4 shadow-sm">
        <label className="block text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
          Navigation Color
        </label>
        
        {!useManualGradient && (
          <div className="flex items-center gap-3 mb-3">
            <input 
              type="color" 
              value={accentColor} 
              onChange={(e) => setAccentColor(e.target.value)}
              className="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-300 hover:border-gray-400 transition-all"
              title="Select navigation color"
            />
            <span className="text-xs font-mono text-gray-600">{accentColor}</span>
          </div>
        )}
        
        <label className="flex items-center gap-2 cursor-pointer mb-3">
          <input 
            type="checkbox" 
            checked={useManualGradient}
            onChange={(e) => setUseManualGradient(e.target.checked)}
            className="w-4 h-4 rounded cursor-pointer"
          />
          <span className="text-xs text-gray-600">Custom gradient</span>
        </label>
        
        {useManualGradient && (
          <div className="space-y-3 mb-3">
            <div className="flex items-center gap-2">
              <input 
                type="color" 
                value={gradientStart} 
                onChange={(e) => setGradientStart(e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-300 hover:border-gray-400 transition-all"
                title="Gradient start color"
              />
              <div className="flex-1">
                <div className="text-[10px] text-gray-500 mb-0.5">Start</div>
                <span className="text-xs font-mono text-gray-600">{gradientStart}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="color" 
                value={gradientEnd} 
                onChange={(e) => setGradientEnd(e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-300 hover:border-gray-400 transition-all"
                title="Gradient end color"
              />
              <div className="flex-1">
                <div className="text-[10px] text-gray-500 mb-0.5">End</div>
                <span className="text-xs font-mono text-gray-600">{gradientEnd}</span>
              </div>
            </div>
          </div>
        )}
        
        {!useManualGradient && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              checked={solidBigButton}
              onChange={(e) => setSolidBigButton(e.target.checked)}
              className="w-4 h-4 rounded cursor-pointer"
            />
            <span className="text-xs text-gray-600">Solid center button</span>
          </label>
        )}
      </div>
      
      <Navigation 
        activeTab={currentPage} 
        onNavigate={setCurrentPage} 
        accentColor={accentColor} 
        solidBigButton={solidBigButton}
        gradientStart={useManualGradient ? gradientStart : null}
        gradientEnd={useManualGradient ? gradientEnd : null}
      />
    </div>
  )
}

export default App
