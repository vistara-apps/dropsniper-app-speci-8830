import { useState } from 'react'
import DropCard from './DropCard'
import { Search, Filter } from 'lucide-react'

export default function LiveDrops({ drops, onClaim, onWatchlist, watchlist, userTier }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRep, setFilterRep] = useState('all')

  const filteredDrops = drops.filter(drop => {
    const matchesSearch = drop.platform.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterRep === 'all' || 
      (filterRep === 'high' && drop.reputationScore >= 70) ||
      (filterRep === 'medium' && drop.reputationScore >= 40 && drop.reputationScore < 70) ||
      (filterRep === 'low' && drop.reputationScore < 40)
    return matchesSearch && matchesFilter
  })

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto pb-20 md:pb-6">
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Live Drops</h2>
        <p className="text-textMuted text-sm md:text-base">Real-time USDT FCFS opportunities</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
          <input
            type="text"
            placeholder="Search platforms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-text placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilterRep('all')}
            className={`px-4 py-3 rounded-lg transition-all ${
              filterRep === 'all' 
                ? 'bg-primary text-bg font-semibold' 
                : 'bg-surface text-textMuted hover:bg-surfaceHover'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterRep('high')}
            className={`px-4 py-3 rounded-lg transition-all ${
              filterRep === 'high' 
                ? 'bg-success text-bg font-semibold' 
                : 'bg-surface text-textMuted hover:bg-surfaceHover'
            }`}
          >
            High Rep
          </button>
          <button
            onClick={() => setFilterRep('medium')}
            className={`px-4 py-3 rounded-lg transition-all ${
              filterRep === 'medium' 
                ? 'bg-warning text-bg font-semibold' 
                : 'bg-surface text-textMuted hover:bg-surfaceHover'
            }`}
          >
            Medium
          </button>
        </div>
      </div>

      {userTier === 'free' && (
        <div className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg">
          <p className="text-sm text-text">
            <span className="font-semibold">Free Tier:</span> 3 alerts per week remaining. 
            <button className="ml-2 text-primary hover:text-primaryHover underline">
              Upgrade to Premium
            </button>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {filteredDrops.map(drop => (
          <DropCard
            key={drop.id}
            drop={drop}
            onClaim={onClaim}
            onWatchlist={onWatchlist}
            isWatched={watchlist.includes(drop.platformId)}
          />
        ))}
      </div>

      {filteredDrops.length === 0 && (
        <div className="text-center py-12">
          <p className="text-textMuted">No drops found matching your criteria</p>
        </div>
      )}
    </div>
  )
}