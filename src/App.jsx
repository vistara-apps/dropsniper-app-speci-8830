import { useState } from 'react'
import Sidebar from './components/Sidebar'
import LiveDrops from './components/LiveDrops'
import Analytics from './components/Analytics'
import Watchlist from './components/Watchlist'
import Settings from './components/Settings'
import NotificationToast from './components/NotificationToast'
import { mockDrops, mockPlatforms } from './data/mockData'

function App() {
  const [activeTab, setActiveTab] = useState('live')
  const [userTier, setUserTier] = useState('free')
  const [watchlist, setWatchlist] = useState([])
  const [claimHistory, setClaimHistory] = useState([])
  const [notifications, setNotifications] = useState([])
  const [autoClaimEnabled, setAutoClaimEnabled] = useState(false)
  const [autoClaimThreshold, setAutoClaimThreshold] = useState(70) // Min reputation score for auto-claim

  const handleClaim = (drop) => {
    const claim = {
      id: Date.now(),
      dropId: drop.id,
      dropName: drop.platform,
      amount: drop.allocationAmount,
      timestamp: new Date().toISOString(),
      success: true,
      txHash: '0x' + Math.random().toString(16).substr(2, 64),
      // FCFS-specific claim data
      claimSpeed: (Math.random() * 5 + 1).toFixed(1), // 1-6 seconds
      competition: drop.competitionLevel
    }
    setClaimHistory([claim, ...claimHistory])
    
    setNotifications([{
      id: Date.now(),
      type: 'success',
      message: `✅ Claim successful! ${drop.allocationAmount} USDT secured`,
      timestamp: new Date().toISOString()
    }, ...notifications])

    setTimeout(() => {
      setNotifications(prev => prev.slice(1))
    }, 5000)
  }

  const handleWatchlist = (platformId) => {
    if (watchlist.includes(platformId)) {
      setWatchlist(watchlist.filter(id => id !== platformId))
    } else {
      setWatchlist([...watchlist, platformId])
    }
  }

  const handleUpgrade = () => {
    setUserTier('premium')
    setNotifications([{
      id: Date.now(),
      type: 'success',
      message: '🎉 Upgraded to Premium! Unlimited alerts unlocked',
      timestamp: new Date().toISOString()
    }, ...notifications])

    setTimeout(() => {
      setNotifications(prev => prev.slice(1))
    }, 5000)
  }

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'live' && (
          <LiveDrops 
            drops={mockDrops} 
            onClaim={handleClaim}
            onWatchlist={handleWatchlist}
            watchlist={watchlist}
            userTier={userTier}
          />
        )}
        {activeTab === 'analytics' && (
          <Analytics 
            claimHistory={claimHistory}
            platforms={mockPlatforms}
          />
        )}
        {activeTab === 'watchlist' && (
          <Watchlist 
            watchlist={watchlist}
            platforms={mockPlatforms}
            onRemove={handleWatchlist}
          />
        )}
        {activeTab === 'settings' && (
          <Settings 
            userTier={userTier}
            onUpgrade={handleUpgrade}
            autoClaimEnabled={autoClaimEnabled}
            setAutoClaimEnabled={setAutoClaimEnabled}
            autoClaimThreshold={autoClaimThreshold}
            setAutoClaimThreshold={setAutoClaimThreshold}
          />
        )}
      </main>

      {notifications.map(notification => (
        <NotificationToast 
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  )
}

export default App