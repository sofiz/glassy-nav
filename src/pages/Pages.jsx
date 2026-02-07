import React from 'react'

const Card = ({ children, className = '' }) => (
  <div className={`bg-white/60 backdrop-blur-lg border border-white/40 rounded-3xl p-6 shadow-sm ${className}`}>
    {children}
  </div>
)

export function HomePage() {
  return (
    <div className="min-h-screen px-4 pt-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Home</h1>
      <p className="text-gray-500 mb-8">Your new glass interface</p>
      
      <Card className="mb-6 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="relative z-10">
          <span className="text-xs font-semibold text-pink-500 uppercase tracking-wider">Featured</span>
          <h2 className="text-xl font-bold text-gray-900 mt-2">Liquid Glass Vaso</h2>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed">High performance React distortion effects with a clean, modern aesthetic.</p>
          <button className="mt-6 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 rounded-xl text-white text-sm font-medium transition-all shadow-lg hover:shadow-xl">
            Explore
          </button>
        </div>
      </Card>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card>
          <div className="text-3xl font-bold text-gray-900">2.4k</div>
          <div className="text-gray-400 text-sm font-medium">Followers</div>
           <div className="mt-2 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
             <div className="h-full w-2/3 bg-pink-400 rounded-full"></div>
           </div>
        </Card>
        <Card>
          <div className="text-3xl font-bold text-gray-900">847</div>
          <div className="text-gray-400 text-sm font-medium">Following</div>
           <div className="mt-2 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
             <div className="h-full w-1/3 bg-blue-400 rounded-full"></div>
           </div>
        </Card>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
      
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i} className="mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-xl shadow-md">
              {['🎨', '📸', '🎵', '📝', '🎮', '💡'][i - 1]}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Activity Item {i}</h3>
              <p className="text-gray-500 text-sm">This is a sample activity description</p>
            </div>
            <span className="text-gray-400 text-xs">{i}h ago</span>
          </div>
        </Card>
      ))}

      <h2 className="text-xl font-bold text-gray-900 mb-4">Trending Now</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="p-4">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 mb-3 flex items-center justify-center text-4xl">
              {['🌅', '🏔️', '🌊', '🌸'][i - 1]}
            </div>
            <h4 className="font-medium text-gray-900 text-sm">Trending #{i}</h4>
            <p className="text-gray-400 text-xs">{(i * 1.2).toFixed(1)}k views</p>
          </Card>
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-4 gap-3 mb-6">
        {['📷', '🎥', '📁', '⚙️', '📊', '🔔', '💬', '❤️'].map((emoji, i) => (
          <Card key={i} className="p-4 text-center">
            <div className="text-2xl mb-1">{emoji}</div>
            <div className="text-gray-500 text-xs">Action</div>
          </Card>
        ))}
      </div>

      <Card className="mb-32">
        <h3 className="font-bold text-gray-900 mb-2">About Glass UI</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          This is a demonstration of the liquid glass navigation effect using the Vaso library. 
          Scroll through this content to see how the navigation bar behaves with the glassmorphism effect.
          The navigation stays fixed at the bottom while content scrolls behind it, creating a beautiful
          layered effect with the backdrop blur.
        </p>
      </Card>
    </div>
  )
}

export function SearchPage() {
  return (
    <div className="min-h-screen px-4 pt-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Search</h1>
      
      <Card className="mb-6 p-2 bg-white/80">
        <div className="flex items-center gap-3 px-2 py-1">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 outline-none border-none focus:ring-0"
          />
        </div>
      </Card>
      
      <div className="mb-6">
        <h3 className="text-gray-500 text-sm font-medium mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {['All', 'Photos', 'Videos', 'Music', 'Documents'].map((cat, i) => (
            <button key={cat} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${i === 0 ? 'bg-gray-900 text-white shadow-md' : 'bg-white/40 text-gray-600 hover:bg-white/60'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function NotificationsPage() {
  return (
    <div className="min-h-screen px-4 pt-8 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        <button className="text-pink-500 text-sm font-medium hover:text-pink-600">Mark all read</button>
      </div>
      
      <div className="space-y-4">
        <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Today</div>
        {[
          { type: 'like', text: 'Sarah liked your post', time: '2m ago', unread: true },
          { type: 'comment', text: 'John commented on your photo', time: '1h ago', unread: true },
        ].map((n, i) => (
          <Card key={i} className={n.unread ? 'border-l-4 border-l-pink-500' : ''}>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-500 flex items-center justify-center text-white shadow-md">
                {n.type === 'like' ? '❤️' : '💬'}
              </div>
              <div className="flex-1">
                <p className="text-gray-900 text-sm font-medium">{n.text}</p>
                <span className="text-gray-400 text-xs">{n.time}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function ProfilePage() {
  return (
    <div className="min-h-screen px-4 pt-8 max-w-md mx-auto">
      <Card className="mb-6 text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 mx-auto mb-4 p-1 shadow-inner">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-4xl shadow-sm">
            👤
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Alex Johnson</h1>
        <p className="text-gray-500 text-sm">@alexj</p>
      </Card>
      
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Posts', value: '142' },
          { label: 'Followers', value: '2.4k' },
          { label: 'Following', value: '847' },
        ].map(s => (
          <Card key={s.label} className="text-center p-3">
            <div className="text-xl font-bold text-gray-900">{s.value}</div>
            <div className="text-gray-400 text-xs">{s.label}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
