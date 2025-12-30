import { TrendingUp, DollarSign, Target, Award, Zap, Clock } from 'lucide-react'

export default function Analytics({ claimHistory, platforms }) {
  const totalClaims = claimHistory.length
  const successfulClaims = claimHistory.filter(c => c.success).length
  const successRate = totalClaims > 0 ? Math.round((successfulClaims / totalClaims) * 100) : 0
  const totalValue = claimHistory.reduce((sum, claim) => {
    const amount = parseFloat(claim.amount.replace(' USDT', ''))
    return sum + amount
  }, 0)

  // FCFS-specific analytics
  const avgClaimSpeed = claimHistory.length > 0 
    ? (claimHistory.reduce((sum, claim) => sum + (claim.claimSpeed || 3.5), 0) / claimHistory.length).toFixed(1)
    : 0
  const fastestClaim = claimHistory.length > 0
    ? Math.min(...claimHistory.map(c => c.claimSpeed || 5)).toFixed(1)
    : 0
  const highCompetitionWins = claimHistory.filter(c => c.competition === 'high').length

  const platformStats = platforms.map(platform => ({
    ...platform,
    claims: claimHistory.filter(c => c.dropName === platform.name).length
  })).sort((a, b) => b.claims - a.claims)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Analytics</h2>
        <p className="text-textMuted">Track your drop performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <span className="text-textMuted text-sm">Total Claims</span>
          </div>
          <p className="text-3xl font-bold">{totalClaims}</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-success" />
            </div>
            <span className="text-textMuted text-sm">Success Rate</span>
          </div>
          <p className="text-3xl font-bold">{successRate}%</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-accent" />
            </div>
            <span className="text-textMuted text-sm">Total Value</span>
          </div>
          <p className="text-3xl font-bold">${totalValue.toFixed(2)}</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-warning" />
            </div>
            <span className="text-textMuted text-sm">Avg ROI</span>
          </div>
          <p className="text-3xl font-bold">+{totalClaims > 0 ? Math.round(totalValue / totalClaims * 10) : 0}%</p>
        </div>
      </div>

      {/* FCFS Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-primary/10 to-success/10 rounded-lg p-6 shadow-card border border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <span className="text-textMuted text-sm">Fastest Claim</span>
          </div>
          <p className="text-3xl font-bold text-primary">{fastestClaim}s</p>
          <p className="text-xs text-textMuted mt-1">Personal record</p>
        </div>

        <div className="bg-gradient-to-br from-accent/10 to-warning/10 rounded-lg p-6 shadow-card border border-accent/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <span className="text-textMuted text-sm">Avg Claim Speed</span>
          </div>
          <p className="text-3xl font-bold text-accent">{avgClaimSpeed}s</p>
          <p className="text-xs text-textMuted mt-1">Average time to claim</p>
        </div>

        <div className="bg-gradient-to-br from-danger/10 to-warning/10 rounded-lg p-6 shadow-card border border-danger/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-danger/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-danger" />
            </div>
            <span className="text-textMuted text-sm">High Competition Wins</span>
          </div>
          <p className="text-3xl font-bold text-danger">{highCompetitionWins}</p>
          <p className="text-xs text-textMuted mt-1">Competitive drops claimed</p>
        </div>
      </div>

      <div className="bg-surface rounded-lg p-6 shadow-card border border-border mb-8">
        <h3 className="text-xl font-semibold mb-4">Platform Performance</h3>
        <div className="space-y-4">
          {platformStats.map(platform => (
            <div key={platform.id} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold">{platform.name}</span>
                  <span className="text-sm text-textMuted">{platform.claims} claims</span>
                </div>
                <div className="w-full bg-surfaceHover rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${platform.successRate}%` }}
                  />
                </div>
              </div>
              <span className="ml-4 text-sm font-semibold text-primary">{platform.successRate}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
        <h3 className="text-xl font-semibold mb-4">Recent Claims</h3>
        <div className="space-y-3">
          {claimHistory.slice(0, 5).map(claim => (
            <div key={claim.id} className="flex items-center justify-between p-4 bg-surfaceHover rounded-lg">
              <div>
                <p className="font-semibold">{claim.dropName}</p>
                <p className="text-sm text-textMuted">{new Date(claim.timestamp).toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">{claim.amount}</p>
                <p className="text-xs text-textMuted font-mono">{claim.txHash.slice(0, 10)}...</p>
              </div>
            </div>
          ))}
          {claimHistory.length === 0 && (
            <p className="text-center text-textMuted py-8">No claims yet. Start claiming drops!</p>
          )}
        </div>
      </div>
    </div>
  )
}