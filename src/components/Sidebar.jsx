import { Target, TrendingUp, Star, Settings, Zap } from 'lucide-react'

const navItems = [
  { id: 'live', label: 'Live Drops', icon: Zap },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'watchlist', label: 'Watchlist', icon: Star },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-surface border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Target className="w-6 h-6 text-bg" />
          </div>
          <div>
            <h1 className="text-xl font-bold">DropSniper</h1>
            <p className="text-xs text-textMuted">Never miss a drop</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-primary text-bg font-semibold shadow-glow' 
                      : 'text-textMuted hover:bg-surfaceHover hover:text-text'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-surfaceHover rounded-lg p-4">
          <p className="text-sm text-textMuted mb-2">Connected Wallet</p>
          <p className="text-xs font-mono text-text">0x742d...3a9f</p>
        </div>
      </div>
    </aside>
  )
}