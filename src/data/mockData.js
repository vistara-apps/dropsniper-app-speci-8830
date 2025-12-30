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
    rugPullRisk: false,
    // FCFS specific fields
    totalSlots: 500,
    remainingSlots: 266,
    claimRate: 8.5, // claims per minute
    competitionLevel: 'medium', // low, medium, high
    fcfsType: 'standard', // standard, speed, gas-war
    estimatedGas: 0.15 // USDT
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
    rugPullRisk: false,
    // FCFS specific fields
    totalSlots: 1000,
    remainingSlots: 433,
    claimRate: 12.6, // claims per minute
    competitionLevel: 'high', // low, medium, high
    fcfsType: 'speed', // standard, speed, gas-war
    estimatedGas: 0.22 // USDT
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
    rugPullRisk: true,
    // FCFS specific fields
    totalSlots: 150,
    remainingSlots: 61,
    claimRate: 5.9, // claims per minute
    competitionLevel: 'low', // low, medium, high
    fcfsType: 'standard', // standard, speed, gas-war
    estimatedGas: 0.12 // USDT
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
    rugPullRisk: false,
    // FCFS specific fields
    totalSlots: 1234,
    remainingSlots: 0,
    claimRate: 20.5, // claims per minute
    competitionLevel: 'high', // low, medium, high
    fcfsType: 'gas-war', // standard, speed, gas-war
    estimatedGas: 0.35 // USDT
  },
  {
    id: 5,
    platform: 'Mega Yield',
    platformId: 5,
    tokenSymbol: 'USDT',
    allocationAmount: '200 USDT',
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 8 * 60000).toISOString(),
    claimUrl: 'https://example.com/claim',
    contractAddress: '0x9f8c163cBA728e99993ABe7495F06c0A3c8Ac8b9',
    chainId: 8453,
    reputationScore: 88,
    riskLevel: 'low',
    status: 'live',
    totalClaims: 742,
    avgClaimTime: 1.2,
    rugPullRisk: false,
    // FCFS specific fields
    totalSlots: 800,
    remainingSlots: 58,
    claimRate: 92.8, // claims per minute - VERY HOT
    competitionLevel: 'high', // low, medium, high
    fcfsType: 'gas-war', // standard, speed, gas-war
    estimatedGas: 0.45 // USDT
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
  },
  {
    id: 5,
    name: 'Mega Yield',
    url: 'https://example.com',
    avgReputationScore: 88,
    totalDrops: 156,
    successRate: 91,
    isVerified: true
  }
]