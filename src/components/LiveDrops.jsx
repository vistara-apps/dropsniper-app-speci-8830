import { useState } from 'react'
import DropCard from './DropCard'
import { Search, Filter, Zap, Clock } from 'lucide-react'

export default function LiveDrops({ drops, onClaim, onWatchlist, watchlist, userTier }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRep, setFilterRep] = useState('all')
  const [sortBy, setSortBy] = useState('urgency') // urgency, reputation, allocation

  const filteredDrops = drops
    .filter(drop => {
      const matchesSearch = drop.platform.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesFilter = filterRep === 'all' || 
        (filterRep === 'high' && drop.reputationScore >= 70) ||
        (filterRep === 'medium' && drop.reputationScore >= 40 && drop.reputationScore < 70) ||
        (filterRep === 'low' && drop.reputationScore < 40)
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      if (sortBy === 'urgency') {
        // Sort by FCFS urgency: time remaining + slot availability + competition
        const aTimeRemaining = (new Date(a.endTime) - new Date()) / 60000
        const bTimeRemaining = (new Date(b.endTime) - new Date()) / 60000
        const aSlotPercent = a.remainingSlots / a.totalSlots
        const bSlotPercent = b.remainingSlots / b.totalSlots
        const aUrgency = (aTimeRemaining * aSlotPercent) / (a.claimRate || 1)
        const bUrgency = (bTimeRemaining * bSlotPercent) / (b.claimRate || 1)
        return aUrgency - bUrgency // Lower = more urgent
      } else if (sortBy === 'reputation') {
        return b.reputationScore - a.reputationScore
      } else if (sortBy === 'allocation') {
        const aAmount = parseFloat(a.allocationAmount)
        const bAmount = parseFloat(b.allocationAmount)
        return bAmount - aAmount
      }
      return 0
    })

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Live Drops</h2>
        <p className="text-textMuted">Real-time USDT FCFS opportunities</p>
      </div>

      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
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

        {/* FCFS Sort Options */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-textMuted font-semibold">Sort by:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('urgency')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                sortBy === 'urgency' 
                  ? 'bg-danger text-bg font-semibold' 
                  : 'bg-surface text-textMuted hover:bg-surfaceHover'
              }`}
            >
              <Zap className="w-4 h-4" />
              FCFS Urgency
            </button>
            <button
              onClick={() => setSortBy('reputation')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                sortBy === 'reputation' 
                  ? 'bg-success text-bg font-semibold' 
                  : 'bg-surface text-textMuted hover:bg-surfaceHover'
              }`}
            >
              Reputation
            </button>
            <button
              onClick={() => setSortBy('allocation')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                sortBy === 'allocation' 
                  ? 'bg-accent text-bg font-semibold' 
                  : 'bg-surface text-textMuted hover:bg-surfaceHover'
              }`}
            >
              Allocation
            </button>
          </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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