# 🚀 Getting Started with NepalChain Credentials

**Complete setup guide to get the NepalChain Credentials blockchain system running.**

---

## 🎯 Quick Navigation

- **Just want to test?** → [5-Minute Quick Start](#5-minute-quick-start)
- **Setting up for development?** → [Developer Setup](#developer-setup)
- **Deploying to production?** → See [DEPLOYMENT.md](docs/DEPLOYMENT.md)
- **University user?** → See [University Guide](docs/UNIVERSITY_GUIDE.md)

---

## 5-Minute Quick Start

Get a local demo running quickly:

```bash
# 1. Clone repository
git clone https://github.com/your-org/nepalchain-credentials.git
cd nepalchain-credentials

# 2. Install all dependencies
npm install

# 3. Start local blockchain (Terminal 1)
npm run dev:contracts

# 4. Deploy contracts (Terminal 2)
npm run deploy:local
# Copy the contract address from output

# 5. Configure web app
cd apps/web
cp .env.example .env.local
# Edit .env.local and paste contract address

# 6. Start web app (Terminal 3)
npm run dev

# 7. Open browser → http://localhost:3000
```

---

## Prerequisites

This will:
- Start a local blockchain on http://127.0.0.1:8545
- Create test accounts with ETH
- Display account addresses and private keys

2. **Deploy Contracts**
```bash
# Terminal 2
cd contracts
npx hardhat run scripts/deploy.js --network localhost
```

3. **Update Contract Address**
Copy the deployed contract address and update `.env`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # paste address here
NEXT_PUBLIC_CHAIN_ID=1337
```

4. **Configure MetaMask**
- Network Name: Localhost 8545
- RPC URL: http://127.0.0.1:8545
- Chain ID: 1337
- Currency Symbol: ETH

Import one of the test accounts from Hardhat node into MetaMask.

5. **Start Web Application**
```bash
# Terminal 3
cd apps/web
npm run dev
```

Visit: http://localhost:3000

#### Option 2: Polygon Mumbai Testnet

1. **Get Test MATIC**
- Visit https://faucet.polygon.technology/
- Enter your wallet address
- Request test MATIC

2. **Deploy to Mumbai**
```bash
cd contracts
npx hardhat run scripts/deploy.js --network mumbai
```

3. **Update Environment**
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # deployed address
NEXT_PUBLIC_CHAIN_ID=80001
NEXT_PUBLIC_RPC_URL=https://rpc-mumbai.maticvigil.com
```

4. **Start Web App**
```bash
cd apps/web
npm run dev
```

### Using the Application

#### 1. University Dashboard (`/university`)

**Register Your University** (First Time Only):
The deployer account is automatically set as admin. To register a university:

```bash
cd contracts
npx hardhat console --network localhost
```

Then in console:
```javascript
const AcademicCredential = await ethers.getContractFactory("AcademicCredential");
const contract = await AcademicCredential.attach("YOUR_CONTRACT_ADDRESS");
await contract.registerUniversity(
  "0xYourUniversityAddress",
  "Your University Name",
  "https://your-logo-url.com/logo.png"
);
```

**Batch Issue Credentials**:
1. Download the CSV template
2. Fill in student information:
   - studentName
   - studentEmail
   - walletAddress (must be valid Ethereum address)
   - degree
   - major
   - graduationDate (YYYY-MM-DD format)
   - gpa (optional)
3. Upload CSV file
4. Review the preview
5. Click "Batch Mint Credentials"
6. Confirm transaction in MetaMask

#### 2. Student Wallet (`/student`)

1. Connect your wallet
2. View your NFT credentials as cards
3. Click on a credential to:
   - View full details
   - Generate QR code
   - Download certificate image
   - Share verification link
4. Each credential shows:
   - Degree and major
   - Graduation date
   - Token ID
   - Verification status

#### 3. Employer Verification (`/verify`)

**Option A: Manual Verification**
1. Enter token ID or verification URL
2. Click "Verify"
3. View complete credential details

**Option B: QR Code Scanning**
1. Click "Scan QR Code"
2. Allow camera access
3. Point camera at student's QR code
4. Credential details displayed automatically

**Verification Shows**:
- ✅ Valid/Invalid status
- Student name and degree
- Major and graduation date
- Issuing university
- Token ID and IPFS hash
- Additional metadata (GPA, email, etc.)

### CSV Template Example

```csv
studentName,studentEmail,walletAddress,degree,major,graduationDate,gpa
John Doe,john@example.com,0x1234567890123456789012345678901234567890,Bachelor of Science,Computer Science,2024-05-15,3.85
Jane Smith,jane@example.com,0x2345678901234567890123456789012345678901,Master of Arts,Business Administration,2024-05-15,3.92
Bob Johnson,bob@example.com,0x3456789012345678901234567890123456789012,Bachelor of Engineering,Mechanical Engineering,2024-05-15,3.78
```

### Troubleshooting

**Contract Not Deployed**
```bash
cd contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
```

**MetaMask Wrong Network**
- Check chain ID matches your .env
- Make sure local node is running
- Reset MetaMask account if needed

**Transaction Fails**
- Ensure wallet has enough ETH/MATIC
- Check account is registered as university
- Verify wallet addresses in CSV are valid

**IPFS Not Working**
- The system works without Pinata API keys
- Mock IPFS hashes are generated for development
- For production, get free keys from https://pinata.cloud

### Production Deployment

1. **Deploy Contracts to Polygon Mainnet**
```bash
cd contracts
npx hardhat run scripts/deploy.js --network polygon
```

2. **Deploy Web App**
```bash
cd apps/web
npm run build
# Deploy to Vercel, Netlify, or your hosting provider
```

3. **Update Environment Variables**
- Set production contract address
- Add production IPFS keys
- Use Polygon mainnet RPC

### Testing

**Run Contract Tests**
```bash
cd contracts
npx hardhat test
```

**Test Coverage**
- Credential issuance
- Batch minting
- Verification
- Revocation
- University registration

### Support & Documentation

- Smart Contract: `contracts/contracts/AcademicCredential.sol`
- Web3 Service: `apps/web/src/lib/web3.ts`
- IPFS Service: `apps/web/src/lib/ipfs.ts`
- Deployment: `contracts/scripts/deploy.js`

### Security Notes

- Never commit private keys
- Use environment variables for sensitive data
- Test thoroughly on testnet before mainnet
- Audit smart contracts before production use
- Credentials are non-transferable by design

### Additional Features

- 📱 Mobile responsive design
- 🎨 Glass-morphism UI
- ⚡ Fast blockchain transactions
- 🔒 Immutable credentials
- 📊 Blockcerts standard compliance
- 🎯 Batch operations support
- 📲 QR code generation
- 🔗 Easy sharing and verification

### Next Steps

1. Start local blockchain
2. Deploy contracts
3. Register your university
4. Upload test credentials
5. Verify everything works
6. Deploy to testnet
7. Test with real wallets
8. Go to production!

## 🎉 You're Ready!

Your academic credential system is now set up and ready to use. Start issuing blockchain-verified diplomas!
