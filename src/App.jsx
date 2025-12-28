import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import LiveDrops from './components/LiveDrops'
import Analytics from './components/Analytics'
import Watchlist from './components/Watchlist'
import Settings from './components/Settings'
import NotificationToast from './components/NotificationToast'
import Onboarding from './components/Onboarding'
import SocialFeed from './components/SocialFeed'
import { mockDrops, mockPlatforms } from './data/mockData'

function App() {
  const [activeTab, setActiveTab] = useState('live')
  const [userTier, setUserTier] = useState('free')
  const [watchlist, setWatchlist] = useState([])
  const [claimHistory, setClaimHistory] = useState([])
  const [notifications, setNotifications] = useState([])
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false)
  const [userReputation, setUserReputation] = useState(0)

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingStatus = localStorage.getItem('dropsniper_onboarding_complete')
    if (onboardingStatus === 'true') {
      setHasCompletedOnboarding(true)
    }

    // Load user reputation
    const savedReputation = localStorage.getItem('dropsniper_reputation')
    if (savedReputation) {
      setUserReputation(parseInt(savedReputation))
    }
  }, [])

  const handleClaim = (drop) => {
    const claim = {
      id: Date.now(),
      dropId: drop.id,
      dropName: drop.platform,
      amount: drop.allocationAmount,
      timestamp: new Date().toISOString(),
      success: true,
      txHash: '0x' + Math.random().toString(16).substr(2, 64)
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

  const handleOnboardingComplete = () => {
    setHasCompletedOnboarding(true)
    localStorage.setItem('dropsniper_onboarding_complete', 'true')
    setUserReputation(100) // Starting reputation
    localStorage.setItem('dropsniper_reputation', '100')
  }

  if (!hasCompletedOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-bg overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        userReputation={userReputation}
      />
      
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
        {activeTab === 'social' && (
          <SocialFeed 
            userReputation={userReputation}
          />
        )}
        {activeTab === 'settings' && (
          <Settings 
            userTier={userTier}
            onUpgrade={handleUpgrade}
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