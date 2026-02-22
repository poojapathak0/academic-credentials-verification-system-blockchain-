# ✅ Pre-Launch Checklist - NepalChain Credentials

Use this checklist to ensure everything is configured correctly before running the application.

---

## 📋 Environment Setup Checklist

### Prerequisites Installed
- [ ] Node.js 18+ (`node --version` shows 18.x or higher)
- [ ] npm 9+ (`npm --version` shows 9.x or higher)
- [ ] Git installed (`git --version` works)
- [ ] MetaMask extension installed in browser

### Repository Setup
- [ ] Repository cloned successfully
- [ ] All dependencies installed (`npm install` completed without errors)
- [ ] No error messages in installation

---

## 🔧 Configuration Checklist

### Contracts Configuration
- [ ] File exists: `contracts/.env`
- [ ] `PRIVATE_KEY` is set (use default for local dev: `0xac0974...`)
- [ ] No syntax errors in .env file

### Web App Configuration
- [ ] File exists: `apps/web/.env.local`
- [ ] `NEXT_PUBLIC_NETWORK` is set (use `localhost` for local)
- [ ] `NEXT_PUBLIC_RPC_URL` is set (use `http://127.0.0.1:8545` for local)
- [ ] `NEXT_PUBLIC_CHAIN_ID` is set (use `31337` for local)
- [ ] `NEXT_PUBLIC_CONTRACT_ADDRESS` is filled in (after deployment)

### IPFS Configuration (Optional for Local Testing)
- [ ] `NEXT_PUBLIC_PINATA_API_KEY` (can be empty for local testing)
- [ ] `NEXT_PUBLIC_PINATA_SECRET_KEY` (can be empty for local testing)
- [ ] `NEXT_PUBLIC_PINATA_JWT` (can be empty for local testing)

---

## 🚀 Deployment Checklist

### Local Blockchain
- [ ] Terminal 1: `npx hardhat node` is running
- [ ] No error messages in Terminal 1
- [ ] Message shows: "Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/"
- [ ] 20 accounts with balances displayed

### Smart Contract Deployment
- [ ] Ran: `npx hardhat run scripts/deploy.js --network localhost`
- [ ] Deployment successful (no errors)
- [ ] Contract address received (starts with 0x)
- [ ] Contract address copied to `apps/web/.env.local`

### Web Application
- [ ] From `apps/web` directory, ran: `npm run dev`
- [ ] No compilation errors
- [ ] Browser can access: http://localhost:3000
- [ ] Home page loads correctly

---

## 🦊 MetaMask Setup Checklist

### Network Configuration
- [ ] Network "Localhost 8545" added to MetaMask
- [ ] Network Name: `Localhost 8545`
- [ ] RPC URL: `http://127.0.0.1:8545`
- [ ] Chain ID: `31337`
- [ ] Currency Symbol: `ETH`
- [ ] Can switch to "Localhost 8545" network

### Account Configuration
- [ ] Test account imported (Account #0 from Hardhat)
- [ ] Private key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- [ ] Account shows 10,000 ETH balance
- [ ] Can see account in MetaMask

### Connection Test
- [ ] Can click "Connect Wallet" on website
- [ ] MetaMask popup appears
- [ ] Can approve connection
- [ ] Wallet address shows on website
- [ ] No error messages

---

## 🎯 Feature Testing Checklist

### Admin Dashboard (/admin)
- [ ] Can access: http://localhost:3000/admin
- [ ] Shows admin privileges (connected with Account #0)
- [ ] Can see statistics dashboard
- [ ] "Register University" button works
- [ ] Form appears when clicked

### Register Test University
- [ ] Imported Account #1 from Hardhat to MetaMask
- [ ] Copied Account #1 address
- [ ] Filled registration form
- [ ] Transaction confirmed in MetaMask
- [ ] University appears in list
- [ ] No error messages

### University Dashboard (/university)
- [ ] Switch MetaMask to Account #1 (university account)
- [ ] Can access: http://localhost:3000/university
- [ ] Shows university dashboard
- [ ] Upload CSV button visible
- [ ] Can select CSV file

### Student Portal (/student)
- [ ] Switch MetaMask to student account
- [ ] Can access: http://localhost:3000/student
- [ ] Shows credential list (after issuance)
- [ ] Can view credential details
- [ ] QR code generation works

### Verification Portal (/verify)
- [ ] Can access: http://localhost:3000/verify (no login needed)
- [ ] Can enter token ID
- [ ] Verification works
- [ ] Shows credential details
- [ ] Shows "Valid" or "Invalid" status

---

## 🐛 Common Issues & Solutions

### Issue: npm install fails
**Check:**
- [ ] Node.js version is 18 or higher
- [ ] Have internet connection
- [ ] Not running as administrator (Windows)
- [ ] No antivirus blocking npm

**Fix:**
```powershell
npm cache clean --force
npm install
```

### Issue: Hardhat node won't start
**Check:**
- [ ] Port 8545 is not already in use
- [ ] No other Hardhat instance running

**Fix:**
```powershell
# Kill process on port 8545
netstat -ano | findstr :8545
taskkill /PID <PID> /F
```

### Issue: Contract deployment fails
**Check:**
- [ ] Hardhat node is running (Terminal 1)
- [ ] Running from `contracts/` directory
- [ ] Using correct command: `npx hardhat run scripts/deploy.js --network localhost`
- [ ] contracts/.env file exists

**Fix:**
- Restart Hardhat node
- Check for typos in command

### Issue: Web app won't start
**Check:**
- [ ] Running from `apps/web/` directory
- [ ] .env.local file exists
- [ ] Contract address is set in .env.local
- [ ] Port 3000 is not in use

**Fix:**
```powershell
# From apps/web directory
rm -rf .next
npm run dev
```

### Issue: MetaMask won't connect
**Check:**
- [ ] MetaMask extension is installed
- [ ] On correct network (Localhost 8545)
- [ ] Account is unlocked
- [ ] Website requests connection
- [ ] No pending transactions

**Fix:**
1. Click MetaMask icon
2. Settings → Advanced → Reset Account
3. Refresh page and try again

### Issue: Transaction fails or pending forever
**Check:**
- [ ] Hardhat node (Terminal 1) is still running
- [ ] On correct network
- [ ] Have sufficient ETH balance
- [ ] No error messages in Terminal 1

**Fix:**
1. Check Terminal 1 for errors
2. Restart Hardhat node
3. Reset MetaMask account
4. Redeploy contract
5. Update contract address in .env.local

### Issue: Contract address error
**Check:**
- [ ] Contract address starts with 0x
- [ ] Contract address is 42 characters long
- [ ] Copied full address (no spaces)
- [ ] Saved .env.local file after editing
- [ ] Restarted web app after editing

**Fix:**
1. Redeploy contract: `npx hardhat run scripts/deploy.js --network localhost`
2. Copy NEW contract address
3. Update .env.local
4. Restart web app (Ctrl+C, then `npm run dev`)

---

## ✅ Success Indicators

You know everything is working when:

- ✅ Three terminals running (blockchain, available, web app)
- ✅ http://localhost:3000 loads without errors
- ✅ MetaMask shows "Connected" on website
- ✅ Wallet address visible in top right
- ✅ Can navigate between pages
- ✅ Admin dashboard shows statistics
- ✅ No error messages in browser console (F12)
- ✅ No error messages in any terminal

---

## 📞 Getting Help

If you're stuck after going through this checklist:

1. **Check Browser Console:**
   - Press F12
   - Go to Console tab
   - Look for error messages (red text)
   - Share these errors when asking for help

2. **Check Terminal Output:**
   - Look at all three terminals
   - Note any error messages
   - Share these when asking for help

3. **Ask for Support:**
   - GitHub Issues: https://github.com/your-org/nepalchain-credentials/issues
   - Email: support@nepalchain.edu.np
   - Include:
     - What step you're on
     - Error messages
     - Operating system
     - Node.js version

---

## 🎓 Learning Resources

- [QUICKSTART.md](QUICKSTART.md) - 5-minute setup guide
- [GETTING_STARTED.md](GETTING_STARTED.md) - Detailed setup guide
- [README.md](README.md) - Complete project overview
- [DEPLOYMENT.md](docs/DEPLOYMENT.md) - Deployment guide
- [UNIVERSITY_GUIDE.md](docs/UNIVERSITY_GUIDE.md) - University manual

---

## 🎯 Ready to Proceed?

Once all checkboxes are checked:

✅ System is configured correctly  
✅ Ready for local testing  
✅ Ready for testnet deployment (with modifications)  
✅ Ready for pilot university onboarding  

**Status Check:**
- Unchecked boxes? → Follow the troubleshooting steps
- All checked? → **You're ready to go!** 🎉

---

**Last Updated:** January 14, 2026  
**Version:** 1.0  
**For:** NepalChain Credentials Local Development

---

**Need a quick test?**
```powershell
# Quick health check command (run from root):
node -v && npm -v && git --version
# All should show version numbers ✓
```
