# �🇵 NepalChain Credentials

**A National Blockchain-Powered Academic Credential Verification System for Nepal**

Built on proven CertiFYI technology by eSatya/Rumsan Associates, NepalChain Credentials transforms how academic credentials are issued, managed, and verified across Nepal's education ecosystem.

---

## 🎯 Project Vision

Eliminate credential fraud, streamline verification, and enhance global recognition of Nepali qualifications through blockchain technology.

### For Nepal
- ✅ **Fraud Prevention**: 90%+ reduction in fake credentials
- ⚡ **Instant Verification**: Seconds instead of weeks
- 🌍 **Global Recognition**: International standards compliance
- 💰 **Cost Savings**: NPR 50M+ annually
- 🏆 **Regional Leadership**: Nepal as South Asian blockchain pioneer

---

## ✨ Features

### For Students (विद्यार्थीहरूका लागि)
- 🎓 **Digital Credentials**: Lifetime access to blockchain certificates
- 📱 **Mobile Wallet**: Own and control your credentials
- 🔗 **QR Codes**: Instant sharing with employers/universities
- 🌐 **Global Portability**: Use anywhere in the world
- 🔒 **Tamper-Proof**: Immutable blockchain records

### For Universities (विश्वविद्यालयहरूका लागि)
- 📤 **Batch Issuance**: Upload CSV, mint hundreds of credentials
- ⚙️ **Automated Verification**: 95% reduction in manual work
- 📊 **Dashboard Analytics**: Track issuance and verification
- 🏛️ **Institution Branding**: Custom logos and signing
- 🔄 **Revocation Support**: Handle fraudulent credentials

### For Employers (नियोक्ताहरूका लागि)
- 🔍 **Instant Verification**: Scan QR or check blockchain
- ✅ **Trust & Confidence**: Cryptographically verified credentials
- 💼 **Faster Hiring**: Reduce recruitment time by 50%
- 📉 **Reduced Fraud Risk**: Eliminate fake degree concerns

### For Government/MoEST (सरकार/शिक्षा मन्त्रालय)
- 🏛️ **System Administration**: Manage universities and policies
- 📈 **National Statistics**: Real-time education data
- 🛡️ **Quality Assurance**: Enhanced sector integrity
- 🌏 **International Standards**: Blockcerts compliance

---

## 🏗️ Architecture

### Technology Stack
- **Blockchain**: Ethereum-compatible (Polygon for low fees)
- **Smart Contracts**: Solidity with OpenZeppelin security
- **Storage**: IPFS (decentralized metadata)
- **Frontend**: Next.js 14, React, TailwindCSS
- **Web3**: Ethers.js, MetaMask integration
- **Standards**: Blockcerts, W3C Verifiable Credentials

### Key Components
```
┌─────────────────────────────────────────┐
│         User Interfaces                 │
│  Student | University | Employer | Admin│
└─────────────┬───────────────────────────┘
              │
       ┌──────▼──────┐
       │ Next.js App │
       └──────┬──────┘
              │
    ┌─────────┴─────────┐
    │  Smart Contracts  │
    │ (AcademicCredential)│
    └─────────┬─────────┘
              │
       ┌──────┴──────┐
       │  Blockchain │◄─────► IPFS Storage
       │  (Polygon)  │         (Metadata)
       └─────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MetaMask wallet
- Git

### Installation

1. **Clone Repository**
```bash
git clone https://github.com/your-org/nepalchain-credentials.git
cd nepalchain-credentials
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure Environment**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Blockchain Network
NEXT_PUBLIC_NETWORK=localhost
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
NEXT_PUBLIC_CHAIN_ID=31337

# IPFS (Pinata)
NEXT_PUBLIC_PINATA_API_KEY=your_pinata_key
NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret

# Contract Address (after deployment)
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
```

4. **Start Local Blockchain**
```bash
npm run dev:contracts
```

5. **Deploy Smart Contracts** (in new terminal)
```bash
npm run deploy:local
```

Copy the contract address to `.env`

6. **Start Web Application**
```bash
npm run dev:web
```

7. **Access the Platform**
- 🏠 Home: http://localhost:3000
- 👨‍🎓 Student Portal: http://localhost:3000/student
- 🏛️ University Dashboard: http://localhost:3000/university
- 🔍 Credential Verification: http://localhost:3000/verify
- ⚙️ Admin/MoEST Dashboard: http://localhost:3000/admin

---

## 📋 Usage Guide

### For Universities: Issue Credentials

1. **Connect Wallet** (must be registered as university)
2. **Prepare CSV File** (see `sample-data/pilot-graduates-2024.csv`)
   ```csv
   studentName,studentEmail,walletAddress,degree,major,graduationDate,gpa
   Ram Kumar Sharma,ram@tu.edu.np,0x123...,BSc,Computer Science,2024-05-15,3.85
   ```
3. **Upload CSV** via University Dashboard
4. **Review & Confirm** batch issuance
5. **Wait for Blockchain Confirmation**
6. **Students Receive** credentials automatically

### For Students: Access Credentials

1. **Connect Wallet** (same address used in CSV)
2. **View Credentials** in Student Portal
3. **Generate QR Code** for sharing
4. **Download Certificate** as image/PDF
5. **Share Link** with employers or universities

### For Employers: Verify Credentials

1. **Scan QR Code** from student's credential
2. **OR Enter Token ID** manually
3. **View Verification Result**:
   - ✅ Valid: Shows credential details, university, issue date
   - ❌ Invalid: Shows revocation status or error
4. **No Login Required** for verification

### For Admins: Manage System

1. **Connect with Admin Wallet**
2. **Register Universities**: Add new institutions
3. **View Analytics**: System-wide statistics
4. **Monitor Activity**: Track issuance and verifications

---

## 🎓 Pilot Universities

### Phase 1 (2026-2027)
- **Tribhuvan University** - Nepal's largest university
- **Kathmandu University** - Premier private institution
- **Pokhara University** - Regional leader
- **CTEVT** - Technical and vocational training

**Target**: 50,000+ credentials in pilot phase

---

## 📊 CSV Format for Batch Minting

Required columns:
- `studentName`: Full name
- `walletAddress`: Ethereum address (0x...)
- `degree`: Degree type (e.g., "Bachelor of Science")
- `major`: Field of study
- `graduationDate`: YYYY-MM-DD format

Optional columns:
- `studentEmail`: Contact email
- `gpa`: Grade point average (0.00-4.00)

**Example**: See `/sample-data/pilot-graduates-2024.csv`

---

## 🔐 Security Features

- ✅ **Immutable Records**: Blockchain prevents tampering
- ✅ **Cryptographic Signatures**: University-signed credentials
- ✅ **Non-Transferable**: Credentials cannot be sold/transferred
- ✅ **Revocation Support**: Handle fraudulent cases
- ✅ **Access Control**: Role-based permissions
- ✅ **Multi-Signature**: Admin operations require multiple approvals
- ✅ **Audit Trail**: Complete transaction history

---

## 🌐 Standards Compliance

- **Blockcerts**: Open standard for blockchain credentials
- **W3C Verifiable Credentials**: Global interoperability
- **ERC-721**: NFT standard for unique credentials
- **IPFS**: Decentralized storage standard

---

## 📱 Mobile Support

- Fully responsive design
- Progressive Web App (PWA)
- QR code scanning
- Mobile wallet integration
- Offline credential viewing (coming soon)

---

## 🌏 Internationalization

### Supported Languages
- 🇬🇧 English (Primary)
- 🇳🇵 Nepali (नेपाली) - Coming soon

### Bilingual Features
- University names in both languages
- UI translations
- Credential metadata
- Help documentation

---

## 📖 Documentation

### For Users
- [Student Guide](docs/STUDENT_GUIDE.md)
- [University Manual](docs/UNIVERSITY_GUIDE.md)
- [Employer Verification Guide](docs/EMPLOYER_GUIDE.md)

### For Administrators
- [Admin Dashboard Guide](docs/ADMIN_GUIDE.md)
- [Policy Framework](docs/POLICY_FRAMEWORK.md)
- [Training Materials](docs/TRAINING.md)

### For Developers
- [Technical Architecture](docs/ARCHITECTURE.md)
- [Smart Contract API](docs/CONTRACT_API.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Contributing Guidelines](docs/CONTRIBUTING.md)

### Project Documents
- [📄 Full Project Proposal](PROJECT_PROPOSAL.md) - Comprehensive funding/implementation proposal

---

## 🚀 Deployment

### Testnet (Mumbai Polygon)
```bash
npm run deploy:mumbai
```

### Mainnet (Polygon)
```bash
npm run deploy:mainnet
```

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

---

## 🧪 Testing

```bash
# Run smart contract tests
npm run test

# Run with coverage
npm run test:coverage

# Run integration tests
npm run test:integration
```

---

## 💰 Cost Estimate

### Per Credential
- Smart contract gas: ~$0.05 (Polygon)
- IPFS storage: ~$0.01
- **Total: ~$0.06 per credential**

### Pilot Phase (50,000 credentials)
- Issuance costs: ~$3,000
- Platform development: Included in grant
- Training & support: Included in grant

---

## 🤝 Contributing

We welcome contributions from developers, educators, and policymakers!

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

---

## 📞 Support & Contact

### Technical Support
- **Email**: support@nepalchain.edu.np
- **Discord**: [Join Community](https://discord.gg/nepalchain)
- **GitHub Issues**: [Report bugs](https://github.com/your-org/nepalchain-credentials/issues)

### Project Inquiries
- **eSatya (Rumsan)**: info@esatya.io
- **Website**: https://certificate.esatya.io
- **MoEST Partnership**: moest@nepalchain.edu.np

---

## 🏆 Built With

- **CertiFYI** - Base platform by eSatya
- **Rahat** - Blockchain expertise from UNICEF project
- **OpenZeppelin** - Smart contract security
- **Next.js** - Frontend framework
- **Hardhat** - Blockchain development
- **IPFS/Pinata** - Decentralized storage

---

## 📜 License

MIT License - See [LICENSE](LICENSE) for details

This project is open-source to encourage adoption and collaboration across Nepal's education sector.

---

## 🙏 Acknowledgments

- **Ministry of Education, Science and Technology (MoEST)** - Policy support
- **University Grants Commission (UGC)** - Academic oversight
- **eSatya/Rumsan Associates** - Technology partner
- **UNICEF Nepal** - Blockchain expertise (Rahat project)
- **Pilot Universities** - TU, KU, Pokhara University, CTEVT
- **Open-Source Community** - Blockcerts, OpenZeppelin, Ethereum

---

## 🎯 Project Goals

### Short-term (2026-2027)
- ✅ Deploy pilot with 3-5 universities
- ✅ Issue 50,000+ blockchain credentials
- ✅ Achieve 95% verification time reduction
- ✅ Train 200+ university staff

### Medium-term (2028-2030)
- 🎯 Expand to 10+ institutions
- 🎯 500,000+ credentials nationally
- 🎯 International recognition partnerships
- 🎯 Self-sustaining business model

### Long-term (2030+)
- 🚀 National credential infrastructure
- 🚀 Regional network (South Asia)
- 🚀 Integration with national digital ID
- 🚀 K-12 and vocational credentials

---

## 📈 Impact Metrics

### Expected Outcomes
- ⏱️ **Verification Time**: 2-6 weeks → < 5 seconds (99% faster)
- 💰 **Cost Savings**: NPR 50-100M annually
- 🛡️ **Fraud Reduction**: 90%+ decrease
- 🌍 **International Mobility**: 50% faster processing

### Success Stories
*Coming soon as pilot progresses...*

---

## 🌟 Why Nepal?

Nepal faces unique challenges:
- Widespread credential fraud affecting education reputation
- Manual verification bottlenecks (2-6 weeks average)
- 500,000+ students abroad needing credential verification
- 4M+ migrant workers requiring skill proof
- Disaster vulnerability (2015 earthquake destroyed 35,000+ records)

**NepalChain Credentials solves all of these.**

---

## 🔗 Related Projects

- [CertiFYI](https://certificate.esatya.io) - Base platform
- [Rahat](https://rahat.io) - UNICEF humanitarian blockchain
- [Blockcerts](https://www.blockcerts.org) - Open standard
- [Digital Nepal](https://mocit.gov.np) - National digital framework

---

**Built with ❤️ for Nepal's Education Future**

*Empowering students, strengthening institutions, building trust through blockchain.*
