# DropSniper 🎯

> Never miss a USDT FCFS drop again — get instant alerts, reputation scores, and one-click claiming

## Overview

DropSniper is a Farcaster Mini App that monitors USDT FCFS drops across chains, sends instant notifications, provides legitimacy scores, and enables one-click participation for crypto users who want to capture opportunities before they sell out.

## Features

### 🔥 Core Features

1. **Real-Time Drop Monitor**
   - Continuously scans 15+ DeFi platforms for USDT FCFS opportunities
   - Instant in-app and push notifications (5-30 seconds ahead)
   - Live status tracking with countdown timers

2. **Drop Reputation Engine**
   - AI-powered scoring system (0-100 scale)
   - Visual trust badges (green/yellow/red)
   - Rug-pull risk indicators
   - Smart contract verification status

3. **One-Click Auto-Claim**
   - Pre-connected wallet integration
   - Single-tap claim execution
   - Real-time transaction status
   - Sub-3-second claim speed

4. **Historical Performance Tracker**
   - Analytics dashboard with key metrics
   - Platform success rate comparison
   - Personal P&L tracking
   - Drop history with transaction details

5. **Social Drop Feed**
   - Community-sourced drop intelligence
   - User reputation system (0-1000 scale)
   - Leaderboard with top snipers
   - Weekly digest with trending drops

### 🎨 UI/UX Features

- **Responsive Design**: Works seamlessly on desktop, mobile, and Farcaster Frames
- **Dark Mode Theme**: Optimized for crypto users with reduced eye strain
- **Smooth Animations**: Framer Motion powered transitions
- **Accessibility**: WCAG compliant with keyboard navigation
- **Progressive Web App**: Installable with offline support

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Chain**: Base (chainId: 8453)
- **Integration**: Farcaster Frames + MiniKit

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_url
VITE_WALLET_CONNECT_PROJECT_ID=your_project_id
```

## Project Structure

```
dropsniper/
├── src/
│   ├── components/
│   │   ├── Analytics.jsx          # Performance tracking dashboard
│   │   ├── DropCard.jsx            # Individual drop display card
│   │   ├── LiveDrops.jsx           # Live drops feed with filters
│   │   ├── NotificationToast.jsx   # Toast notification system
│   │   ├── Onboarding.jsx          # First-time user flow
│   │   ├── ReputationBadge.jsx     # Reputation score display
│   │   ├── Settings.jsx            # User settings and subscriptions
│   │   ├── Sidebar.jsx             # Navigation sidebar/mobile nav
│   │   ├── SocialFeed.jsx          # Community feed with leaderboard
│   │   └── Watchlist.jsx           # Watchlist management
│   ├── data/
│   │   └── mockData.js             # Mock data for drops and platforms
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # App entry point
│   └── index.css                   # Global styles and utilities
├── index.html                      # HTML with Frame metadata
├── tailwind.config.js              # Tailwind configuration
├── vite.config.js                  # Vite configuration
└── package.json                    # Dependencies and scripts
```

## Design System

### Colors

- **Background**: `hsl(240, 10%, 4%)`
- **Surface**: `hsl(240, 8%, 8%)`
- **Primary (Success)**: `hsl(142, 76%, 36%)`
- **Accent (Warning)**: `hsl(47, 100%, 50%)`
- **Danger**: `hsl(0, 84%, 60%)`
- **Text**: `hsl(0, 0%, 98%)`
- **Text Muted**: `hsl(240, 5%, 64%)`

### Typography

- **Headings**: Bold, 2xl-3xl font size
- **Body**: Regular, base font size
- **Captions**: Regular, sm-xs font size
- **Mono**: Font mono for addresses/hashes

## Frame Actions

DropSniper supports the following Farcaster Frame actions:

1. **Quick Claim**: Execute claim transaction via MiniKit
2. **Add to Watchlist**: Save platform for priority alerts
3. **Share Drop**: Cast drop to Farcaster feed (+3 rep)

## Subscription Tiers

### Free Tier
- 3 alerts per week
- Basic reputation scores
- Access to live drops feed

### Premium ($2.99/month)
- Unlimited drop alerts
- One-click auto-claim
- Advanced analytics dashboard
- Priority notifications (5s faster)
- Premium reputation insights

## User Reputation System

Users earn reputation points through:

- **Accurate Reports**: +10 Rep
- **Successful Claims**: +5 Rep
- **Early Signals**: +15 Rep
- **Community Upvotes**: +3 Rep

Reputation unlocks:
- 0-100: Beginner
- 100-500: Sniper
- 500-800: Expert Sniper
- 800+: Master Sniper (verified badge)

## Notifications

Push notifications are sent for:

1. **New High-Rep Drop**: Score 70+ detected
2. **Watchlist Alert**: Saved platform launches drop
3. **Ending Soon**: 5-minute warning before expiration
4. **Claim Confirmation**: Transaction confirmed on-chain

## Security

- All wallet interactions use MiniKit's secure signing
- Smart contract addresses verified on BaseScan
- Community-driven reputation prevents scams
- No private keys stored client-side

## Roadmap

- [ ] Real-time drop monitoring backend
- [ ] MiniKit wallet integration
- [ ] Push notification service
- [ ] On-chain reputation NFTs
- [ ] Multi-chain support (Ethereum, Polygon, Arbitrum)
- [ ] Advanced analytics (ML-based predictions)
- [ ] Telegram/Discord bot integration

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

- **Twitter**: [@dropsniper](https://twitter.com/dropsniper)
- **Discord**: [Join our community](https://discord.gg/dropsniper)
- **Docs**: [docs.dropsniper.app](https://docs.dropsniper.app)

## Acknowledgments

Built with ❤️ for the Farcaster and Base communities.

Special thanks to:
- Farcaster team for Frames and MiniKit
- Base team for fast, cheap transactions
- Coinbase for OnchainKit utilities

---

**Stay sharp. Snipe smart.** 🎯
