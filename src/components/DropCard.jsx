import { motion } from 'framer-motion'
import { Clock, Star, ExternalLink, AlertTriangle, CheckCircle, Share2 } from 'lucide-react'
import ReputationBadge from './ReputationBadge'

export default function DropCard({ drop, onClaim, onWatchlist, isWatched }) {
  const isLive = drop.status === 'live'
  const timeRemaining = Math.floor((new Date(drop.endTime) - new Date()) / 1000 / 60)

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
          <div className="flex items-center gap-2 mb-2">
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
          </div>
          <p className="text-sm text-textMuted">{drop.tokenSymbol} Drop</p>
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
          <span className="text-2xl font-bold text-primary">{drop.allocationAmount} USDT</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Reputation</span>
          <ReputationBadge score={drop.reputationScore} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Time Remaining</span>
          <div className="flex items-center gap-1 text-sm">
            <Clock className="w-4 h-4" />
            <span>{timeRemaining > 0 ? `${timeRemaining}m` : 'Ended'}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-textMuted text-sm">Total Claims</span>
          <span className="text-sm">{drop.totalClaims}</span>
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