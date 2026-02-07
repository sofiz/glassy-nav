import React, { useState } from 'react'
import Navigation from './components/Navigation'
import { HomePage, SearchPage, NotificationsPage, ProfilePage } from './pages/Pages'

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
  const [mainColor, setMainColor] = useState('blue')

  const colors = ['blue', 'pink', 'purple', 'red', 'green', 'amber', 'indigo', 'rose'];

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
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setMainColor(color)}
              className={`w-8 h-8 rounded-lg transition-all ${
                mainColor === color
                  ? 'ring-2 ring-offset-2 ring-gray-400 scale-110'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: color === 'blue' ? '#3b82f6' : 
                                color === 'pink' ? '#ec4899' :
                                color === 'purple' ? '#a855f7' :
                                color === 'red' ? '#ef4444' :
                                color === 'green' ? '#22c55e' :
                                color === 'amber' ? '#f59e0b' :
                                color === 'indigo' ? '#6366f1' :
                                color === 'rose' ? '#f43f5e' :
                                '#3b82f6'
              }}
              title={color}
            />
          ))}
        </div>
      </div>
      
      <Navigation activeTab={currentPage} onNavigate={setCurrentPage} mainColor={mainColor} />
    </div>
  )
}

export default App
