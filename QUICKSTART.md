# ⚡ NepalChain Credentials - 5-Minute Quick Start

**Get the system running locally in 5 minutes!**

---

## ✅ Prerequisites Checklist

Before starting, make sure you have:
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MetaMask browser extension installed
- [ ] Git installed

---

## 🚀 Step-by-Step Setup

### Step 1: Clone & Install (2 minutes)

```powershell
# Clone the repository
git clone https://github.com/your-org/nepalchain-credentials.git
cd nepalchain-credentials

# Install all dependencies (this takes ~1-2 minutes)
npm install
```

**✓ What this does:** Downloads the project and installs all required packages.

---

### Step 2: Start Blockchain (30 seconds)

Open a **new terminal** (Terminal 1) and run:

```powershell
cd contracts
npx hardhat node
```

**✓ What you'll see:**
- "Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/"
- List of 20 accounts with private keys
- Keep this terminal running!

**⚠️ Don't close this terminal!** The blockchain needs to stay running.

---

### Step 3: Deploy Smart Contract (30 seconds)

Open **another new terminal** (Terminal 2) and run:

```powershell
cd contracts
npx hardhat run scripts/deploy.js --network localhost
```

**✓ What you'll see:**
```
Deploying contracts with account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
AcademicCredential deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

**📋 COPY THE CONTRACT ADDRESS** (the 0x5FbDB... part) - you'll need it next!

---

### Step 4: Configure Web App (1 minute)

```powershell
# Go to web app directory
cd apps/web

# Copy environment template
cp .env.example .env.local

# Edit .env.local (use notepad or any text editor)
notepad .env.local
```

**Edit the file:**
1. Find the line: `NEXT_PUBLIC_CONTRACT_ADDRESS=`
2. Paste your contract address after the `=`
3. Example: `NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3`
4. Save and close

**✓ Your .env.local should look like:**
```env
NEXT_PUBLIC_NETWORK=localhost
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
# ... rest of file
```

---

### Step 5: Start Web Application (1 minute)

In the same terminal (or a new Terminal 3):

```powershell
# Make sure you're in apps/web directory
npm run dev
```

**✓ What you'll see:**
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

**🎉 Success!** Open your browser and go to: **http://localhost:3000**

---

### Step 6: Setup MetaMask (1 minute)

#### A. Add Local Network to MetaMask

1. Open MetaMask extension
2. Click the network dropdown (top center)
3. Click "Add Network" → "Add a network manually"
4. Fill in:
   - **Network Name**: `Localhost 8545`
   - **New RPC URL**: `http://127.0.0.1:8545`
   - **Chain ID**: `31337`
   - **Currency Symbol**: `ETH`
5. Click "Save"

#### B. Import Test Account

1. Go back to **Terminal 1** (where Hardhat node is running)
2. Copy the **private key of Account #0** (first one, starts with `0xac0974...`)
3. In MetaMask:
   - Click your account icon (top right)
   - "Import Account"
   - Paste the private key
   - Click "Import"

**✓ You should now see:** "Account 2" with 10,000 ETH balance

---

### Step 7: Connect & Test (30 seconds)

1. **Go to:** http://localhost:3000
2. **Click:** "Connect Wallet" button
3. **MetaMask popup:** Click "Next" → "Connect"
4. **✓ Success!** You're connected

---

## 🎓 What to Try Next

### Test Admin Dashboard
1. Go to: http://localhost:3000/admin
2. You'll see the admin panel (Account #0 is automatically admin)
3. Try registering a test university

### Register a Test University
1. In MetaMask, copy **Account #1's address** (click account, click address to copy)
2. In Admin Dashboard, click "Register University"
3. Fill in:
   - **Wallet Address**: (paste Account #1's address)
   - **University Name**: Test University
   - **Nepali Name**: परीक्षण विश्वविद्यालय
   - **Registration Number**: TU-TEST-001
   - **Location**: Kathmandu
4. Click "Register University"
5. Confirm in MetaMask

### Test Credential Issuance
1. Switch MetaMask to **Account #2** (the university account you just registered)
2. Go to: http://localhost:3000/university
3. Download sample CSV: `/sample-data/pilot-graduates-2024.csv`
4. Edit the CSV - replace wallet addresses with Hardhat test addresses
5. Upload the CSV
6. Confirm transaction

### View as Student
1. Switch MetaMask to the wallet address you used in the CSV
2. Go to: http://localhost:3000/student
3. See your credential!

---

## 🐛 Troubleshooting

### Problem: "npm install" fails
**Solution:** 
```powershell
# Clear npm cache and try again
npm cache clean --force
npm install
```

### Problem: Port 8545 already in use
**Solution:**
```powershell
# Find and kill the process
netstat -ano | findstr :8545
# Note the PID, then:
taskkill /PID <PID> /F
```

### Problem: MetaMask won't connect
**Solution:**
1. Make sure you're on "Localhost 8545" network
2. Make sure Hardhat node (Terminal 1) is still running
3. Try refreshing the page

### Problem: Contract address not found
**Solution:**
1. Make sure you copied the FULL address (0x...)
2. Make sure you saved .env.local after editing
3. Restart the web app (Ctrl+C, then `npm run dev`)

### Problem: Transaction fails
**Solution:**
1. Check Terminal 1 (Hardhat node) for error messages
2. Make sure you have ETH balance in MetaMask
3. Try resetting MetaMask account: Settings → Advanced → Reset Account

---

## 📝 Summary of What's Running

When everything is working, you should have:

✅ **Terminal 1:** Hardhat node (blockchain)  
✅ **Terminal 2:** Available for commands  
✅ **Terminal 3:** Web app (npm run dev)  
✅ **Browser:** http://localhost:3000  
✅ **MetaMask:** Connected to Localhost 8545  

---

## 🎯 Next Steps

Now that you have it running:

1. **Read the guides:**
   - [University Guide](docs/UNIVERSITY_GUIDE.md) - How to issue credentials
   - [Full Documentation](README.md) - Complete system overview

2. **Test all features:**
   - Admin dashboard
   - University credential issuance
   - Student wallet
   - Employer verification

3. **Deploy to testnet:**
   - See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for Mumbai testnet deployment

---

## ❓ Need Help?

- **Documentation:** See [GETTING_STARTED.md](GETTING_STARTED.md) for detailed setup
- **Issues:** Check [GitHub Issues](https://github.com/your-org/nepalchain-credentials/issues)
- **Support:** support@nepalchain.edu.np

---

**You're all set! 🎉 Start exploring NepalChain Credentials!**

**Time taken:** ~5 minutes  
**Status:** ✅ Complete and running locally Guide

## Prerequisites
- Node.js v18 or higher
- MetaMask browser extension
- Git

## Installation

1. **Install all dependencies:**
```bash
npm install
```

## Development Setup

### Option 1: Automated Start (Recommended)

Run everything with one command:
```bash
npm run dev
```

This will start both the blockchain and web app.

### Option 2: Manual Start

**Terminal 1 - Start Local Blockchain:**
```bash
cd contracts
npx hardhat node
```
Keep this terminal running. You'll see 20 test accounts with private keys.

**Terminal 2 - Deploy Smart Contracts:**
```bash
cd contracts
npx hardhat run scripts/deploy.js --network localhost
```

**Terminal 3 - Start Web Application:**
```bash
cd apps/web
npm run dev
```

The app will be available at `http://localhost:3000`

## Configuration

### 1. Connect MetaMask to Local Blockchain

1. Open MetaMask
2. Click the network dropdown
3. Select "Add Network" → "Add a network manually"
4. Enter these details:
   - **Network Name:** Localhost 8545
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 1337
   - **Currency Symbol:** ETH

### 2. Import Test Accounts

Import any test account from the Hardhat node output:

**Account #0 (Deployer/Admin):**
- Address: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- Private Key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

**Account #1 (University):**
- Address: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
- Private Key: `0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d`

**Account #2 (Student):**
- Address: `0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC`
- Private Key: `0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a`

### 3. Get the Contract Address

After deployment, copy the contract address from the terminal output and update `.env`:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=<YOUR_DEPLOYED_CONTRACT_ADDRESS>
NEXT_PUBLIC_CHAIN_ID=1337
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
```

## Using the Application

### 1. University Dashboard (`/university`)

**Setup:**
1. Connect MetaMask with Account #0 (deployer) or Account #1 (university)
2. Account #1 is automatically registered as a university

**Issue Credentials:**
1. Download the sample CSV template
2. Fill in student details (use test wallet addresses from Hardhat)
3. Upload the CSV file
4. Click "Batch Mint Credentials"
5. Approve the MetaMask transaction

**Sample CSV Format:**
```csv
studentName,studentEmail,walletAddress,degree,major,graduationDate,gpa
John Doe,john@example.com,0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC,Bachelor of Science,Computer Science,2024-05-15,3.85
```

### 2. Student Wallet (`/student`)

**Setup:**
1. Switch MetaMask to a student account (Account #2 or any account that received credentials)
2. Navigate to `/student`

**Features:**
- View all your NFT credentials
- Generate QR codes for verification
- Download certificate images
- Share verification links

### 3. Employer Verification (`/verify`)

**Verify Credentials:**
1. Navigate to `/verify`
2. Choose one of these methods:
   - Enter the Token ID directly
   - Paste the verification URL
   - Scan a QR code from a student's credential
3. View complete credential details and verification status

## Troubleshooting

### "hardhat is not recognized"

Run commands from the `contracts` directory:
```bash
cd contracts
npx hardhat <command>
```

### Port Already in Use

**If port 8545 (blockchain) is in use:**
```bash
# Find and kill the process
netstat -ano | findstr :8545
taskkill /PID <PID> /F
```

**If port 3000 (web app) is in use:**
```bash
# Use a different port
cd apps/web
npx next dev -p 3001
```

### MetaMask Transaction Errors

1. **"Nonce too high":** Reset MetaMask account (Settings → Advanced → Reset Account)
2. **"Insufficient funds":** Make sure you're connected to localhost network with test accounts
3. **"Wrong network":** Switch MetaMask to "Localhost 8545" network

### Contract Not Found

1. Make sure the blockchain is running (`npx hardhat node` in contracts folder)
2. Deploy the contract (`npx hardhat run scripts/deploy.js --network localhost` in contracts folder)
3. Update `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env` file

## Testing Features

### Test Batch Minting

Use this sample data with test wallet addresses:

```csv
studentName,studentEmail,walletAddress,degree,major,graduationDate,gpa
Alice Johnson,alice@test.com,0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC,Bachelor of Science,Computer Science,2024-05-15,3.85
Bob Smith,bob@test.com,0x90F79bf6EB2c4f870365E785982E1f101E93b906,Master of Arts,Business Administration,2024-05-15,3.92
Charlie Brown,charlie@test.com,0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65,Bachelor of Engineering,Electrical Engineering,2024-05-15,3.78
```

### Test Verification

1. Mint credentials as university
2. Switch to student account and view credentials
3. Copy the Token ID or generate QR code
4. Use `/verify` page to verify the credential

## Production Deployment

### Deploy to Polygon Mumbai Testnet

1. **Get Mumbai MATIC:**
   - Visit [Mumbai Faucet](https://faucet.polygon.technology/)
   - Get test MATIC tokens

2. **Configure `.env`:**
```env
PRIVATE_KEY=your_private_key_here
NEXT_PUBLIC_CHAIN_ID=80001
NEXT_PUBLIC_RPC_URL=https://rpc-mumbai.maticvigil.com
POLYGONSCAN_API_KEY=your_polygonscan_api_key
```

3. **Deploy Contract:**
```bash
cd contracts
npx hardhat run scripts/deploy.js --network mumbai
```

4. **Deploy Web App:**
```bash
cd apps/web
npm run build
# Deploy to Vercel, Netlify, or your hosting provider
```

### Optional: Configure IPFS with Pinata

1. Sign up at [Pinata](https://pinata.cloud)
2. Get API keys
3. Add to `.env`:
```env
NEXT_PUBLIC_PINATA_API_KEY=your_api_key
NEXT_PUBLIC_PINATA_SECRET_KEY=your_secret_key
NEXT_PUBLIC_IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs/
```

## Architecture

```
academic-credentials-blockchain/
├── apps/
│   └── web/              # Next.js application
│       ├── src/
│       │   ├── app/      # Pages (university, student, verify)
│       │   ├── components/ # UI components
│       │   ├── hooks/    # React hooks
│       │   ├── lib/      # Web3 & IPFS services
│       │   └── contracts/ # Contract ABI
│       └── package.json
├── contracts/            # Smart contracts
│   ├── contracts/        # Solidity files
│   ├── scripts/          # Deployment scripts
│   └── hardhat.config.js
└── package.json          # Root package

```

## Key Features Implemented

✅ **Smart Contracts**
- ERC721 NFT credentials
- Batch minting support
- Role-based access control
- Non-transferable credentials
- Revocation mechanism

✅ **University Dashboard**
- CSV bulk upload
- Batch minting with progress tracking
- Credential management
- Glass-morphism UI design

✅ **Student Wallet**
- NFT credential cards
- QR code generation
- Download certificates
- Share verification links
- Responsive mobile design

✅ **Employer Verification**
- Token ID verification
- QR code scanning
- Wallet address lookup
- Detailed credential display
- Blockchain authenticity proof

✅ **Blockcerts Standard**
- Standard credential structure
- IPFS metadata storage
- Verifiable credentials format
- Issuer verification

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error messages in browser console (F12)
3. Check Hardhat node output for blockchain errors
4. Ensure MetaMask is connected to the correct network

## License

MIT
