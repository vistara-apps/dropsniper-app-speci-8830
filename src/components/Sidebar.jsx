import { Target, TrendingUp, Star, Settings, Zap, Users, Award } from 'lucide-react'

const navItems = [
  { id: 'live', label: 'Live Drops', icon: Zap },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'watchlist', label: 'Watchlist', icon: Star },
  { id: 'social', label: 'Social Feed', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ activeTab, setActiveTab, userReputation }) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-surface border-r border-border flex-col">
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

        <div className="p-4 border-t border-border space-y-3">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-accent" />
              <p className="text-sm text-textMuted">Reputation Score</p>
            </div>
            <p className="text-2xl font-bold text-primary">{userReputation || 0}</p>
            <p className="text-xs text-textMuted mt-1">Rank: Sniper</p>
          </div>
          
          <div className="bg-surfaceHover rounded-lg p-4">
            <p className="text-sm text-textMuted mb-2">Connected Wallet</p>
            <p className="text-xs font-mono text-text">0x742d...3a9f</p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-50">
        <ul className="flex items-center justify-around py-2">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-textMuted'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label.split(' ')[0]}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Mobile Header */}
      <div className="md:hidden bg-surface border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Target className="w-5 h-5 text-bg" />
            </div>
            <div>
              <h1 className="text-lg font-bold">DropSniper</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-xs font-semibold text-primary">{userReputation || 0} Rep</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}