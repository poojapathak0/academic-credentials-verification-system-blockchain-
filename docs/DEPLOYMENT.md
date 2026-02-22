# 🚀 NepalChain Credentials - Deployment Guide

Complete deployment instructions for staging, testnet, and production environments.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Local Development](#local-development)
4. [Testnet Deployment (Mumbai/Polygon)](#testnet-deployment)
5. [Mainnet Deployment (Polygon)](#mainnet-deployment)
6. [Post-Deployment Configuration](#post-deployment)
7. [Monitoring & Maintenance](#monitoring)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software
- Node.js 18.x or higher
- npm 9.x or higher
- Git
- MetaMask or similar Web3 wallet

### Required Accounts
- **Wallet**: Ethereum/Polygon wallet with:
  - Admin role deployment wallet
  - University wallet(s) for testing
  - Student wallet(s) for testing
- **IPFS**: Pinata account (free tier sufficient for testing)
- **RPC Provider**: Alchemy or Infura account (optional for better performance)

### Funding Requirements

#### Testnet (Mumbai)
- Get free testnet MATIC from faucets:
  - https://mumbaifaucet.com/
  - https://faucet.polygon.technology/

#### Mainnet (Polygon)
- Deployment cost: ~5-10 MATIC ($3-6 USD)
- University registration: ~0.1 MATIC each
- Credential issuance: ~0.05 MATIC per credential
- Recommended initial funding: 50 MATIC per university

---

## Environment Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-org/nepalchain-credentials.git
cd nepalchain-credentials
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install workspace dependencies
cd contracts && npm install
cd ../apps/web && npm install
cd ../..
```

### 3. Create Environment Files

#### Root `.env` (optional)
```env
# Workspace configuration
NODE_ENV=development
```

#### Contracts `.env`
Create `contracts/.env`:
```env
# Network Configuration
PRIVATE_KEY=your_deployment_wallet_private_key
MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
POLYGON_RPC_URL=https://polygon-rpc.com
POLYGONSCAN_API_KEY=your_polygonscan_api_key

# Optional: Use Alchemy/Infura for better performance
# MUMBAI_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_KEY
# POLYGON_RPC_URL=https://polygon-mainnet.g.alchemy.com/v2/YOUR_KEY
```

#### Web App `.env.local`
Create `apps/web/.env.local`:
```env
# Blockchain Network
NEXT_PUBLIC_NETWORK=localhost
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_CHAIN_ID=31337

# IPFS Configuration (Pinata)
NEXT_PUBLIC_PINATA_API_KEY=your_pinata_api_key
NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret_api_key
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt

# Contract Address (will be populated after deployment)
NEXT_PUBLIC_CONTRACT_ADDRESS=

# Application Settings
NEXT_PUBLIC_APP_NAME=NepalChain Credentials
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Local Development

### 1. Start Local Blockchain

Terminal 1:
```bash
cd contracts
npx hardhat node
```

This starts a local Ethereum node at `http://127.0.0.1:8545` with pre-funded accounts.

### 2. Deploy Contracts Locally

Terminal 2:
```bash
cd contracts
npx hardhat run scripts/deploy.js --network localhost
```

Output will include:
```
AcademicCredential deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

Copy this address!

### 3. Update Web App Configuration

Edit `apps/web/.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### 4. Start Web Application

Terminal 3:
```bash
cd apps/web
npm run dev
```

Access at: http://localhost:3000

### 5. Configure MetaMask for Local Development

1. Add Network:
   - Network Name: Localhost 8545
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 31337
   - Currency Symbol: ETH

2. Import Accounts:
   - Copy private keys from Hardhat node output
   - Import into MetaMask for testing

---

## Testnet Deployment (Mumbai)

### 1. Get Testnet MATIC

1. Visit faucet: https://mumbaifaucet.com/
2. Enter your wallet address
3. Wait for MATIC to arrive (~1-2 minutes)

### 2. Configure Mumbai Environment

Update `contracts/.env`:
```env
PRIVATE_KEY=your_wallet_private_key_with_matic
MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
```

Update `apps/web/.env.local`:
```env
NEXT_PUBLIC_NETWORK=mumbai
NEXT_PUBLIC_RPC_URL=https://rpc-mumbai.maticvigil.com
NEXT_PUBLIC_CHAIN_ID=80001
```

### 3. Deploy to Mumbai

```bash
cd contracts
npx hardhat run scripts/deploy.js --network mumbai
```

Expected output:
```
Deploying contracts with account: 0x...
Account balance: 1.0 MATIC
AcademicCredential deployed to: 0xAbC123...
Deployment complete!
```

**Save the contract address!**

### 4. Verify Contract on PolygonScan

```bash
npx hardhat verify --network mumbai 0xAbC123... 
```

### 5. Update Web App

Edit `apps/web/.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xAbC123...
```

### 6. Deploy Web App

#### Option A: Vercel (Recommended)
```bash
cd apps/web
vercel --prod
```

#### Option B: Traditional Hosting
```bash
cd apps/web
npm run build
# Upload /out or /.next to hosting provider
```

### 7. Configure MetaMask for Mumbai

Network Details:
- Network Name: Mumbai Testnet
- RPC URL: https://rpc-mumbai.maticvigil.com
- Chain ID: 80001
- Currency Symbol: MATIC
- Block Explorer: https://mumbai.polygonscan.com

---

## Mainnet Deployment (Polygon)

⚠️ **PRODUCTION DEPLOYMENT - PROCEED WITH CAUTION**

### Pre-Deployment Checklist

- [ ] All tests passing (`npm run test`)
- [ ] Security audit completed
- [ ] Testnet deployment successful and tested
- [ ] All environment variables configured
- [ ] Backup of all private keys and configuration
- [ ] Team review completed
- [ ] Rollback plan prepared

### 1. Prepare Production Wallets

Create separate wallets for:
- **Admin**: System administrator (holds DEFAULT_ADMIN_ROLE)
- **Deployer**: Contract deployment (can be same as admin)
- **Universities**: Each institution needs a wallet

Fund wallets:
- Admin/Deployer: 50 MATIC minimum
- Each University: 10 MATIC minimum

### 2. Configure Production Environment

`contracts/.env`:
```env
PRIVATE_KEY=your_production_deployer_private_key
POLYGON_RPC_URL=https://polygon-rpc.com
POLYGONSCAN_API_KEY=your_polygonscan_api_key
```

`apps/web/.env.production`:
```env
NEXT_PUBLIC_NETWORK=polygon
NEXT_PUBLIC_RPC_URL=https://polygon-rpc.com
NEXT_PUBLIC_CHAIN_ID=137
NEXT_PUBLIC_CONTRACT_ADDRESS=
NEXT_PUBLIC_PINATA_API_KEY=your_pinata_api_key
NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret_key
NEXT_PUBLIC_APP_URL=https://credentials.gov.np
```

### 3. Deploy to Polygon Mainnet

```bash
cd contracts
npx hardhat run scripts/deploy.js --network polygon
```

**SAVE ALL OUTPUT!**

### 4. Verify Contract

```bash
npx hardhat verify --network polygon 0xContractAddress
```

### 5. Update Production Config

Edit `apps/web/.env.production`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourProductionContractAddress
```

### 6. Deploy Production Web App

#### Vercel
```bash
cd apps/web
vercel --prod
```

#### Custom Server (Ubuntu/Nginx)
```bash
# Build
cd apps/web
npm run build

# Upload to server
scp -r .next ubuntu@server:/var/www/nepalchain/

# On server
pm2 start npm --name "nepalchain" -- start
```

### 7. Configure Production Domain

Point DNS to your deployment:
```
credentials.gov.np → Your Vercel/server IP
```

---

## Post-Deployment Configuration

### 1. Register Admin

The deployer wallet automatically receives admin role. Verify:

```javascript
// In Hardhat console
npx hardhat console --network polygon

const contract = await ethers.getContractAt("AcademicCredential", "0xContractAddress");
const ADMIN_ROLE = await contract.ADMIN_ROLE();
const hasRole = await contract.hasRole(ADMIN_ROLE, "0xYourAdminAddress");
console.log("Has admin role:", hasRole);
```

### 2. Register Universities

Using the admin dashboard or programmatically:

```javascript
const tx = await contract.registerUniversity(
  "0xUniversityWalletAddress",
  "Tribhuvan University",
  "त्रिभुवन विश्वविद्यालय",
  "https://ipfs.io/ipfs/tu-logo",
  "TU-UGC-001",
  "Kathmandu"
);
await tx.wait();
```

### 3. Test End-to-End Flow

1. **Admin**: Register test university ✓
2. **University**: Issue test credential ✓
3. **Student**: View credential in wallet ✓
4. **Employer**: Verify credential ✓

### 4. Set Up Monitoring

#### Contract Events
```javascript
// Listen for credential issuance
contract.on("CredentialIssued", (tokenId, student, university, ipfsHash) => {
  console.log(`Credential ${tokenId} issued to ${student}`);
});
```

#### Application Monitoring
- Set up Sentry or similar for error tracking
- Configure analytics (Google Analytics, Mixpanel)
- Set up uptime monitoring (UptimeRobot, Pingdom)

---

## Monitoring & Maintenance

### Contract Monitoring

#### Check System Health
```bash
npx hardhat run scripts/check-health.js --network polygon
```

#### View Statistics
```javascript
const stats = await contract.getSystemStatistics();
console.log("Total Credentials:", stats.totalCredentials);
console.log("Total Universities:", stats.totalUniversities);
```

### Database Backups

IPFS data is automatically backed up by Pinata. For additional security:

```bash
# Export all IPFS hashes
node scripts/backup-ipfs-hashes.js > backup-$(date +%Y%m%d).json
```

### Gas Price Optimization

Monitor gas prices:
- https://polygonscan.com/gastracker
- Recommended: Set max gas price in scripts

```javascript
const tx = await contract.issueCredential(..., {
  maxFeePerGas: ethers.utils.parseUnits("100", "gwei")
});
```

### Security Audits

Schedule regular audits:
- Code review: Quarterly
- Dependency updates: Monthly
- Security scan: Weekly

```bash
npm audit
npm run test
```

---

## Troubleshooting

### Issue: Contract deployment fails

**Error**: `insufficient funds for gas * price + value`

**Solution**:
```bash
# Check balance
npx hardhat run scripts/check-balance.js --network polygon

# Get MATIC from exchange and transfer to deployer wallet
```

### Issue: Transaction reverts

**Error**: `execution reverted: Not authorized`

**Solution**:
- Verify wallet has correct role
- Check wallet address matches expected address
- Ensure contract interaction is from correct network

### Issue: IPFS upload fails

**Error**: `Pinata API error 401`

**Solution**:
```bash
# Verify API keys
curl https://api.pinata.cloud/data/testAuthentication \
  -H "pinata_api_key: YOUR_KEY" \
  -H "pinata_secret_api_key: YOUR_SECRET"
```

### Issue: MetaMask connection fails

**Solution**:
1. Check network is added to MetaMask
2. Verify Chain ID matches
3. Clear MetaMask cache: Settings → Advanced → Reset Account

### Issue: Slow transaction confirmation

**Solution**:
- Polygon can take 1-5 minutes for confirmation
- Check status: https://polygonscan.com/tx/YOUR_TX_HASH
- Increase gas price if stuck

---

## Rollback Procedure

If critical issues arise post-deployment:

### 1. Pause New Issuance
```javascript
// Grant emergency admin role, then:
await contract.pause(); // If pausable implemented
```

### 2. Communicate Issues
- Notify universities via email/SMS
- Update status page
- Social media announcement

### 3. Deploy Fix
- Deploy new contract version
- Migrate data if needed
- Update web app configuration

### 4. Resume Operations
```javascript
await contract.unpause();
```

---

## Performance Optimization

### Frontend
```bash
# Analyze bundle size
cd apps/web
npm run build
npm run analyze
```

### Smart Contracts
- Batch operations where possible
- Use events instead of storage for historical data
- Optimize struct packing

### IPFS
- Pin frequently accessed content
- Use CDN for IPFS gateway (e.g., Cloudflare IPFS)
- Cache metadata in frontend

---

## Scaling Considerations

### When to Scale

**Metrics to Monitor**:
- Credentials/day > 1000: Consider batch optimization
- Verifications/day > 10,000: Add caching layer
- Universities > 50: Implement pagination
- Gas costs > NPR 100,000/month: Optimize contract calls

### Scaling Strategies

1. **Batch Operations**: Group transactions
2. **Layer 2**: Consider zkSync or Arbitrum
3. **Caching**: Redis for verification results
4. **CDN**: CloudFlare for static assets
5. **Database**: Add indexer (The Graph)

---

## Cost Management

### Monthly Cost Estimates

**Testnet (Mumbai)**:
- Infrastructure: $50-100/month (hosting)
- IPFS: Free (Pinata free tier)
- Total: ~$100/month

**Mainnet (Polygon)**:
- Gas fees: ~$500-1000/month (10,000 credentials)
- IPFS: $20/month (Pinata paid tier)
- Infrastructure: $200-500/month (hosting)
- Total: ~$1,000-2,000/month

### Optimization Tips
- Issue credentials in batches during low gas periods
- Use IPFS CID deduplication
- Implement credential issuance scheduling

---

## Support & Resources

### Official Documentation
- Polygon: https://docs.polygon.technology/
- Hardhat: https://hardhat.org/docs
- OpenZeppelin: https://docs.openzeppelin.com/

### Community Support
- NepalChain Discord: [link]
- GitHub Issues: https://github.com/your-org/nepalchain-credentials/issues
- Email: support@nepalchain.edu.np

### Emergency Contacts
- Technical Lead: tech@nepalchain.edu.np
- eSatya Support: support@esatya.io
- 24/7 Hotline: +977-XXX-XXXX

---

## Appendix: Deployment Checklist

### Pre-Deployment
- [ ] Code review completed
- [ ] All tests passing
- [ ] Security audit completed
- [ ] Environment variables configured
- [ ] Wallets funded
- [ ] Backup plan ready
- [ ] Team trained

### Deployment Day
- [ ] Deploy smart contracts
- [ ] Verify on explorer
- [ ] Register admin
- [ ] Register test university
- [ ] Deploy web application
- [ ] Configure DNS
- [ ] End-to-end testing
- [ ] Monitoring setup

### Post-Deployment
- [ ] Register production universities
- [ ] User training sessions
- [ ] Documentation shared
- [ ] Support channels active
- [ ] Performance monitoring
- [ ] Backup systems verified

---

**Deployment Prepared by**: NepalChain Technical Team
**Last Updated**: January 2026
**Version**: 1.0

For deployment support: support@nepalchain.edu.np
