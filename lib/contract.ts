import { JsonRpcProvider, Contract } from 'ethers'

export const CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '0xc08221a151aC440345B87aa292D96c33226334F2'
export const USDT_TOKEN_ADDRESS =
  process.env.NEXT_PUBLIC_USDT_ADDRESS || '0x1Bb0271D069811115F90576c6572577ea5D9f89C'
export const SUPPORTED_CHAIN_ID = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '43113')
export const USDT_DECIMALS = 6

const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || 'https://api.avax-test.network/ext/bc/C/rpc'
export const EXPLORER_URL = process.env.NEXT_PUBLIC_EXPLORER_URL || 'https://testnet.snowtrace.io'

/** Read-only provider (no wallet needed) */
export function getReadProvider() {
  return new JsonRpcProvider(RPC_URL)
}

export function getTxUrl(hash: string) {
  return `${EXPLORER_URL}/tx/${hash}`
}

export function getAddressUrl(address: string) {
  return `${EXPLORER_URL}/address/${address}`
}

// ── MockUSDC ERC-20 ABI ─────────────────────────────────────────────────────

export const USDT_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function balanceOf(address account) view returns (uint256)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function transfer(address to, uint256 amount) returns (bool)',
] as const

// ── AI Agent Rental Marketplace ABI ─────────────────────────────────────────

export const MARKETPLACE_ABI = [
  // Read functions
  'function owner() view returns (address)',
  'function paymentToken() view returns (address)',
  'function platformFeePercent() view returns (uint256)',
  'function totalAgents() view returns (uint256)',
  'function totalPlatformFees() view returns (uint256)',
  'function agents(uint256 agentId) view returns (uint256 id, address provider, string metadataURI, uint256 pricePerPeriod, uint256 periodDuration, bool isPaused, uint256 totalRatings, uint256 ratingCount)',
  'function rentals(uint256 agentId, address renter) view returns (address renter, uint256 startTime, uint256 expiryTime, uint256 allowedRatingsCount)',
  'function earnings(address user) view returns (uint256)',

  // Events
  'event AgentRegistered(uint256 indexed agentId, address indexed provider, uint256 pricePerPeriod, uint256 periodDuration, string metadataURI)',
  'event AgentRented(uint256 indexed agentId, address indexed renter, uint256 startTime, uint256 expiryTime)',
  'event AgentUpdated(uint256 indexed agentId, uint256 pricePerPeriod, bool isPaused)',
  'event ListingStatusToggled(uint256 indexed agentId, bool isPaused)',
  'event FundsWithdrawn(address indexed user, uint256 amount)',
  'event AgentRated(uint256 indexed agentId, address indexed renter, uint8 rating)',

  // Write functions
  'function registerAgent(string metadataURI, uint256 pricePerPeriod, uint256 durationInDays)',
  'function rentAgent(uint256 agentId)',
  'function rateAgent(uint256 agentId, uint8 rating)',
  'function withdraw()',
  'function updateAgent(uint256 agentId, uint256 newPrice, bool isPaused)',
  'function toggleListingStatus(uint256 agentId)',
] as const

// ── Contract factory functions ──────────────────────────────────────────────

export function getMarketplaceContract(signerOrProvider: ConstructorParameters<typeof Contract>[2]) {
  return new Contract(CONTRACT_ADDRESS, MARKETPLACE_ABI, signerOrProvider)
}

export function getUsdtContract(signerOrProvider: ConstructorParameters<typeof Contract>[2]) {
  return new Contract(USDT_TOKEN_ADDRESS, USDT_ABI, signerOrProvider)
}
