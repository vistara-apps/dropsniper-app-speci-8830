import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Star, ExternalLink, AlertTriangle, CheckCircle, Share2, Copy, Check } from 'lucide-react'
import ReputationBadge from './ReputationBadge'

export default function DropCard({ drop, onClaim, onWatchlist, isWatched }) {
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const [claiming, setClaiming] = useState(false)
  
  const isLive = drop.status === 'live'
  const timeRemaining = Math.floor((new Date(drop.endTime) - new Date()) / 1000 / 60)

  const handleShare = async () => {
    const shareText = `Just found ${drop.allocationAmount} drop on ${drop.platform} 🎯 Reputation: ${drop.reputationScore}/100 | Claim on DropSniper!`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${drop.platform} Drop`,
          text: shareText
        })
      } catch (err) {
        console.log('Share canceled')
      }
    } else {
      // Fallback to copy to clipboard
      navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
        setShowShareMenu(false)
      }, 2000)
    }
  }

  const handleClaim = async () => {
    setClaiming(true)
    // Simulate transaction delay
    setTimeout(() => {
      onClaim(drop)
      setClaiming(false)
    }, 1500)
  }

  const handleViewContract = () => {
    window.open(`https://basescan.org/address/${drop.contractAddress}`, '_blank')
  }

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
          onClick={handleClaim}
          disabled={!isLive || claiming}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all relative overflow-hidden ${
            isLive
              ? 'bg-primary text-bg hover:bg-primaryHover shadow-glow'
              : 'bg-surfaceHover text-textMuted cursor-not-allowed'
          }`}
        >
          {claiming ? (
            <span className="flex items-center justify-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full"
              />
              Processing...
            </span>
          ) : isLive ? '⚡ Claim Now' : 'Ended'}
        </button>

        <div className="relative">
          <button 
            onClick={() => setShowShareMenu(!showShareMenu)}
            className="px-4 py-3 bg-surfaceHover rounded-lg hover:bg-surface transition-all"
          >
            <Share2 className="w-5 h-5 text-textMuted hover:text-accent" />
          </button>
          
          <AnimatePresence>
            {showShareMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="absolute bottom-full right-0 mb-2 bg-surface border border-border rounded-lg shadow-elevated p-2 w-48 z-10"
              >
                <button
                  onClick={handleShare}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surfaceHover transition-all text-left"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-success" />
                      <span className="text-sm text-success">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-textMuted" />
                      <span className="text-sm">Share Drop</span>
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={handleViewContract}
          className="px-4 py-3 bg-surfaceHover rounded-lg hover:bg-surface transition-all"
          title="View on BaseScan"
        >
          <ExternalLink className="w-5 h-5 text-textMuted hover:text-primary" />
        </button>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-textMuted font-mono">{drop.contractAddress}</p>
      </div>
    </motion.div>
  )
}