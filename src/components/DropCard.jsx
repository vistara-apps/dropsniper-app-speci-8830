import { motion } from 'framer-motion'
import { Clock, Star, ExternalLink, AlertTriangle, CheckCircle, Share2, Zap, Users, TrendingUp, Fuel } from 'lucide-react'
import ReputationBadge from './ReputationBadge'

export default function DropCard({ drop, onClaim, onWatchlist, isWatched }) {
  const isLive = drop.status === 'live'
  const timeRemaining = Math.floor((new Date(drop.endTime) - new Date()) / 1000 / 60)
  const slotPercentage = drop.remainingSlots && drop.totalSlots 
    ? Math.round((drop.remainingSlots / drop.totalSlots) * 100) 
    : 0
  const isUrgent = slotPercentage < 30 || timeRemaining < 10
  const isHotDrop = drop.claimRate > 50

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-surface rounded-lg p-6 shadow-card border-2 transition-all ${
        isLive 
          ? 'border-primary shadow-glow' 
          : 'border-border hover:border-border/50'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <h3 className="text-xl font-semibold">{drop.platform}</h3>
            {isLive && (
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="px-2 py-1 bg-primary text-bg text-xs font-bold rounded-full"
              >
                LIVE
              </motion.span>
            )}
            {isHotDrop && (
              <motion.span
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="px-2 py-1 bg-danger text-bg text-xs font-bold rounded-full flex items-center gap-1"
              >
                <Zap className="w-3 h-3" />
                HOT
              </motion.span>
            )}
            {drop.fcfsType === 'gas-war' && (
              <span className="px-2 py-1 bg-warning text-bg text-xs font-bold rounded-full flex items-center gap-1">
                <Fuel className="w-3 h-3" />
                GAS WAR
              </span>
            )}
            {drop.fcfsType === 'speed' && (
              <span className="px-2 py-1 bg-accent text-bg text-xs font-bold rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                SPEED
              </span>
            )}
          </div>
          <p className="text-sm text-textMuted">{drop.tokenSymbol} FCFS Drop</p>
        </div>

        <button
          onClick={() => onWatchlist(drop.platformId)}
          className={`p-2 rounded-lg transition-all ${
            isWatched 
              ? 'bg-accent text-bg' 
              : 'bg-surfaceHover text-textMuted hover:text-accent'
          }`}
        >
          <Star className={`w-5 h-5 ${isWatched ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Allocation</span>
          <span className="text-2xl font-bold text-primary">{drop.allocationAmount}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Reputation</span>
          <ReputationBadge score={drop.reputationScore} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Time Remaining</span>
          <div className={`flex items-center gap-1 text-sm font-semibold ${timeRemaining < 10 && isLive ? 'text-danger' : ''}`}>
            <Clock className="w-4 h-4" />
            <span>{timeRemaining > 0 ? `${timeRemaining}m` : 'Ended'}</span>
          </div>
        </div>

        {/* FCFS Specific Info */}
        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Slots Available</span>
          <div className={`text-sm font-semibold ${isUrgent && isLive ? 'text-danger' : 'text-success'}`}>
            {drop.remainingSlots} / {drop.totalSlots} ({slotPercentage}%)
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Claim Rate</span>
          <div className="flex items-center gap-1 text-sm">
            <Users className="w-4 h-4" />
            <span className={`font-semibold ${drop.claimRate > 20 ? 'text-warning' : ''}`}>
              {drop.claimRate}/min
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Competition</span>
          <span className={`text-xs font-bold px-2 py-1 rounded ${
            drop.competitionLevel === 'high' ? 'bg-danger text-bg' :
            drop.competitionLevel === 'medium' ? 'bg-warning text-bg' :
            'bg-success text-bg'
          }`}>
            {drop.competitionLevel.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Est. Gas</span>
          <span className="text-sm">{drop.estimatedGas} USDT</span>
        </div>
      </div>

      {drop.rugPullRisk && (
        <div className="mb-4 p-3 bg-danger/10 border border-danger/20 rounded-lg flex items-start gap-2">
          <AlertTriangle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
          <p className="text-sm text-danger">Community flagged: Potential rug pull risk</p>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => onClaim(drop)}
          disabled={!isLive}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
            isLive
              ? 'bg-primary text-bg hover:bg-primaryHover shadow-glow'
              : 'bg-surfaceHover text-textMuted cursor-not-allowed'
          }`}
        >
          {isLive ? '⚡ Claim Now' : 'Ended'}
        </button>

        <button className="px-4 py-3 bg-surfaceHover rounded-lg hover:bg-surface transition-all">
          <Share2 className="w-5 h-5 text-textMuted" />
        </button>

        <button className="px-4 py-3 bg-surfaceHover rounded-lg hover:bg-surface transition-all">
          <ExternalLink className="w-5 h-5 text-textMuted" />
        </button>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-textMuted font-mono">{drop.contractAddress}</p>
      </div>
    </motion.div>
  )
}