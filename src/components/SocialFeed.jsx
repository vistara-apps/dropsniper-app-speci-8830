import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, MessageCircle, ThumbsUp, Share2, Award, ChevronDown, Filter, Trophy } from 'lucide-react'
import ReputationBadge from './ReputationBadge'

const mockFeedPosts = [
  {
    id: 1,
    author: 'CryptoSniper',
    authorFid: '12345',
    authorReputation: 850,
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    content: 'Just claimed 75 USDT from Yield Farm Pro! Transaction confirmed in 1.8s ⚡',
    dropDetails: {
      platform: 'Yield Farm Pro',
      amount: '75 USDT',
      reputation: 92,
      txHash: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063'
    },
    upvotes: 34,
    comments: 8,
    shares: 5,
    type: 'claim_success'
  },
  {
    id: 2,
    author: 'DropHunter',
    authorFid: '23456',
    authorReputation: 720,
    timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
    content: '⚠️ Warning: QuickSwap drop looks suspicious. Contract not verified, team anonymous. Avoid!',
    dropDetails: {
      platform: 'QuickSwap',
      amount: '25 USDT',
      reputation: 35,
      rugPullRisk: true
    },
    upvotes: 67,
    comments: 15,
    shares: 12,
    type: 'warning'
  },
  {
    id: 3,
    author: 'WhaleWatcher',
    authorFid: '34567',
    authorReputation: 950,
    timestamp: new Date(Date.now() - 2 * 60 * 60000).toISOString(),
    content: 'New platform alert: DefiMax launching FCFS drops tomorrow. Verified team, audited contracts. Getting ready! 🎯',
    dropDetails: {
      platform: 'DefiMax',
      reputation: 88,
      isVerified: true
    },
    upvotes: 89,
    comments: 23,
    shares: 31,
    type: 'early_signal'
  },
  {
    id: 4,
    author: 'TokenSniper',
    authorFid: '45678',
    authorReputation: 680,
    timestamp: new Date(Date.now() - 4 * 60 * 60000).toISOString(),
    content: 'DeFi Protocol X consistently delivers. 12 successful claims this month, 100% payout rate. Highly recommend!',
    dropDetails: {
      platform: 'DeFi Protocol X',
      reputation: 94
    },
    upvotes: 45,
    comments: 11,
    shares: 8,
    type: 'review'
  }
]

const leaderboard = [
  { rank: 1, username: 'CryptoSniper', reputation: 950, claims: 234, badge: '🥇' },
  { rank: 2, username: 'WhaleWatcher', reputation: 920, claims: 198, badge: '🥈' },
  { rank: 3, username: 'DropMaster', reputation: 885, claims: 176, badge: '🥉' },
  { rank: 4, username: 'TokenHunter', reputation: 850, claims: 167, badge: '⭐' },
  { rank: 5, username: 'DefiPro', reputation: 820, claims: 145, badge: '⭐' },
]

export default function SocialFeed({ userReputation }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [showLeaderboard, setShowLeaderboard] = useState(false)
  const [posts, setPosts] = useState(mockFeedPosts)

  const handleUpvote = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, upvotes: post.upvotes + 1 }
        : post
    ))
  }

  const filteredPosts = posts.filter(post => {
    if (activeFilter === 'all') return true
    return post.type === activeFilter
  })

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto pb-20 md:pb-6">
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Social Feed</h2>
            <p className="text-textMuted text-sm md:text-base">Community-sourced drop intelligence</p>
          </div>
          
          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent/20 to-primary/20 border border-accent/30 rounded-lg hover:border-accent/50 transition-all"
          >
            <Trophy className="w-5 h-5 text-accent" />
            <span className="font-semibold">Leaderboard</span>
          </button>
        </div>

        {/* Co-Creation CTA */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6 text-bg" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Share Your Drops, Earn Reputation</h3>
              <p className="text-sm text-textMuted mb-4">
                Report early signals, verify legitimacy, and help the community avoid scams. 
                Top contributors earn premium access and reputation rewards.
              </p>
              <button className="px-4 py-2 bg-primary text-bg font-semibold rounded-lg hover:bg-primaryHover transition-all">
                Submit Drop Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-textMuted flex-shrink-0" />
            {[
              { id: 'all', label: 'All Posts' },
              { id: 'claim_success', label: 'Claims' },
              { id: 'warning', label: 'Warnings' },
              { id: 'early_signal', label: 'Early Signals' },
              { id: 'review', label: 'Reviews' }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary text-bg font-semibold'
                    : 'bg-surface text-textMuted hover:bg-surfaceHover'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Feed Posts */}
          <div className="space-y-4">
            {filteredPosts.map(post => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-lg p-6 shadow-card border border-border hover:border-border/50 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-bg font-bold text-sm">
                      {post.author.charAt(0)}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">{post.author}</span>
                      <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                        {post.authorReputation} Rep
                      </span>
                      <span className="text-textMuted text-sm">
                        {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="mb-4">{post.content}</p>

                    {post.dropDetails && (
                      <div className="bg-surfaceHover rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">{post.dropDetails.platform}</span>
                          {post.dropDetails.reputation && (
                            <ReputationBadge score={post.dropDetails.reputation} />
                          )}
                        </div>
                        {post.dropDetails.amount && (
                          <p className="text-primary font-semibold mb-1">{post.dropDetails.amount}</p>
                        )}
                        {post.dropDetails.txHash && (
                          <p className="text-xs text-textMuted font-mono">{post.dropDetails.txHash.slice(0, 20)}...</p>
                        )}
                        {post.dropDetails.rugPullRisk && (
                          <div className="mt-2 flex items-center gap-2 text-danger text-sm">
                            <span className="text-xs">⚠️</span>
                            <span>Rug pull risk detected</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => handleUpvote(post.id)}
                        className="flex items-center gap-2 text-textMuted hover:text-primary transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm">{post.upvotes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-textMuted hover:text-accent transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 text-textMuted hover:text-accent transition-colors">
                        <Share2 className="w-4 h-4" />
                        <span className="text-sm">{post.shares}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Weekly Digest */}
          <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">Weekly Digest</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-textMuted mb-1">Most Profitable Drop</p>
                <p className="font-semibold text-primary">Yield Farm Pro - 100 USDT</p>
              </div>
              
              <div>
                <p className="text-sm text-textMuted mb-1">Fastest Sellout</p>
                <p className="font-semibold">DeFi Protocol X - 45 seconds</p>
              </div>
              
              <div>
                <p className="text-sm text-textMuted mb-1">Most Avoided Scam</p>
                <p className="font-semibold text-danger">CryptoScamCoin</p>
              </div>
              
              <div>
                <p className="text-sm text-textMuted mb-1">Top Platform</p>
                <p className="font-semibold">Yield Farm Pro - 94% success</p>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          {showLeaderboard && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface rounded-lg p-6 shadow-card border border-border"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" />
                Top Snipers
              </h3>
              
              <div className="space-y-3">
                {leaderboard.map(user => (
                  <div key={user.rank} className="flex items-center justify-between p-3 bg-surfaceHover rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{user.badge}</span>
                      <div>
                        <p className="font-semibold">{user.username}</p>
                        <p className="text-xs text-textMuted">{user.claims} successful claims</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{user.reputation}</p>
                      <p className="text-xs text-textMuted">Rep</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg border border-accent/20">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Your Rank</span>
                  <span className="text-sm font-bold text-accent">#{userReputation < 820 ? '12' : '6'}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-textMuted">Keep claiming to climb!</span>
                  <span className="text-xs font-semibold text-accent">{userReputation} Rep</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Identity Playground */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Build Your Reputation</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-textMuted">Accurate Reports</span>
                <span className="text-success font-semibold">+10 Rep</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textMuted">Successful Claims</span>
                <span className="text-success font-semibold">+5 Rep</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textMuted">Early Signals</span>
                <span className="text-success font-semibold">+15 Rep</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textMuted">Community Upvotes</span>
                <span className="text-success font-semibold">+3 Rep</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
