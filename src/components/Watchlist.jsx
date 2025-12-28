import { Star, Trash2, Bell } from 'lucide-react'

export default function Watchlist({ watchlist, platforms, onRemove }) {
  const watchedPlatforms = platforms.filter(p => watchlist.includes(p.id))

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto pb-20 md:pb-6">
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Watchlist</h2>
        <p className="text-textMuted text-sm md:text-base">Get priority alerts for these platforms</p>
      </div>

      {watchedPlatforms.length === 0 ? (
        <div className="bg-surface rounded-lg p-12 shadow-card border border-border text-center">
          <Star className="w-16 h-16 text-textMuted mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No platforms in watchlist</h3>
          <p className="text-textMuted">Add platforms from the Live Drops page to get instant notifications</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {watchedPlatforms.map(platform => (
            <div key={platform.id} className="bg-surface rounded-lg p-6 shadow-card border border-border">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{platform.name}</h3>
                  <p className="text-sm text-textMuted">{platform.totalDrops} total drops</p>
                </div>
                <button
                  onClick={() => onRemove(platform.id)}
                  className="p-2 bg-danger/10 text-danger rounded-lg hover:bg-danger/20 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-textMuted text-sm">Success Rate</span>
                  <span className="font-semibold text-primary">{platform.successRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-textMuted text-sm">Avg Reputation</span>
                  <span className="font-semibold">{platform.avgReputationScore}/100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-textMuted text-sm">Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    platform.isVerified 
                      ? 'bg-success/10 text-success' 
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {platform.isVerified ? 'Verified' : 'Unverified'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg">
                <Bell className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-semibold">Priority alerts enabled</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}