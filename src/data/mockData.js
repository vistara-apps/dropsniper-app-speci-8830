export const mockDrops = [
  {
    id: 1,
    platform: 'DeFi Protocol X',
    platformId: 1,
    tokenSymbol: 'USDT',
    allocationAmount: '50 USDT',
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 30 * 60000).toISOString(),
    claimUrl: 'https://example.com/claim',
    contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f3a9f',
    chainId: 8453,
    reputationScore: 85,
    riskLevel: 'low',
    status: 'live',
    totalClaims: 234,
    avgClaimTime: 2.3,
    rugPullRisk: false
  },
  {
    id: 2,
    platform: 'Yield Farm Pro',
    platformId: 2,
    tokenSymbol: 'USDT',
    allocationAmount: '100 USDT',
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 45 * 60000).toISOString(),
    claimUrl: 'https://example.com/claim',
    contractAddress: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
    chainId: 8453,
    reputationScore: 92,
    riskLevel: 'low',
    status: 'live',
    totalClaims: 567,
    avgClaimTime: 1.8,
    rugPullRisk: false
  },
  {
    id: 3,
    platform: 'Quick Swap',
    platformId: 3,
    tokenSymbol: 'USDT',
    allocationAmount: '25 USDT',
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 15 * 60000).toISOString(),
    claimUrl: 'https://example.com/claim',
    contractAddress: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
    chainId: 8453,
    reputationScore: 55,
    riskLevel: 'medium',
    status: 'live',
    totalClaims: 89,
    avgClaimTime: 4.2,
    rugPullRisk: true
  },
  {
    id: 4,
    platform: 'Staking Rewards',
    platformId: 4,
    tokenSymbol: 'USDT',
    allocationAmount: '75 USDT',
    startTime: new Date(Date.now() - 60 * 60000).toISOString(),
    endTime: new Date(Date.now() - 10 * 60000).toISOString(),
    claimUrl: 'https://example.com/claim',
    contractAddress: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
    chainId: 8453,
    reputationScore: 78,
    riskLevel: 'low',
    status: 'ended',
    totalClaims: 1234,
    avgClaimTime: 2.1,
    rugPullRisk: false
  }
]

export const mockPlatforms = [
  {
    id: 1,
    name: 'DeFi Protocol X',
    url: 'https://example.com',
    avgReputationScore: 85,
    totalDrops: 45,
    successRate: 88,
    isVerified: true
  },
  {
    id: 2,
    name: 'Yield Farm Pro',
    url: 'https://example.com',
    avgReputationScore: 92,
    totalDrops: 67,
    successRate: 94,
    isVerified: true
  },
  {
    id: 3,
    name: 'Quick Swap',
    url: 'https://example.com',
    avgReputationScore: 55,
    totalDrops: 23,
    successRate: 45,
    isVerified: false
  },
  {
    id: 4,
    name: 'Staking Rewards',
    url: 'https://example.com',
    avgReputationScore: 78,
    totalDrops: 89,
    successRate: 76,
    isVerified: true
  }
]