import { Crown, Bell, Wallet, Shield } from 'lucide-react'

export default function Settings({ userTier, onUpgrade }) {
  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto pb-20 md:pb-6">
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Settings</h2>
        <p className="text-textMuted text-sm md:text-base">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Crown className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-semibold">Subscription</h3>
          </div>

          {userTier === 'free' ? (
            <div>
              <div className="mb-4">
                <p className="text-textMuted mb-2">Current Plan: <span className="font-semibold text-text">Free Tier</span></p>
                <p className="text-sm text-textMuted">3 alerts per week • Basic reputation scores</p>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 mb-4">
                <h4 className="text-lg font-semibold mb-2">Upgrade to Premium</h4>
                <ul className="space-y-2 mb-4 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Unlimited drop alerts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>One-click auto-claim</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Advanced analytics dashboard</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Priority notifications (5s faster)</span>
                  </li>
                </ul>
                <button
                  onClick={onUpgrade}
                  className="w-full py-3 bg-primary text-bg font-semibold rounded-lg hover:bg-primaryHover transition-all shadow-glow"
                >
                  Upgrade for $2.99/month
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-primary" />
                <span className="font-semibold text-primary">Premium Active</span>
              </div>
              <p className="text-sm text-textMuted mb-4">Unlimited alerts • Auto-claim enabled</p>
              <button className="text-sm text-danger hover:underline">
                Cancel subscription
              </button>
            </div>
          )}
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-semibold">Notifications</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">High-reputation drops</p>
                <p className="text-sm text-textMuted">Score 70+ only</p>
              </div>
              <button className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-bg rounded-full" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Watchlist alerts</p>
                <p className="text-sm text-textMuted">Priority notifications</p>
              </div>
              <button className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-bg rounded-full" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">All drops</p>
                <p className="text-sm text-textMuted">Including low-reputation</p>
              </div>
              <button className="w-12 h-6 bg-surfaceHover rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-textMuted rounded-full" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Wallet className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-semibold">Connected Wallet</h3>
          </div>

          <div className="bg-surfaceHover rounded-lg p-4 mb-4">
            <p className="text-sm text-textMuted mb-1">Address</p>
            <p className="font-mono text-sm">0x742d35Cc6634C0532925a3b844Bc9e7595f3a9f</p>
          </div>

          <button className="text-sm text-danger hover:underline">
            Disconnect wallet
          </button>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-success" />
            <h3 className="text-xl font-semibold">Security</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-lg">
              <span className="text-sm">Two-factor authentication</span>
              <span className="text-xs text-success font-semibold">Enabled</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-lg">
              <span className="text-sm">Transaction signing</span>
              <span className="text-xs text-success font-semibold">Required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}