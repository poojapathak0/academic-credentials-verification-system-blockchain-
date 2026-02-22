# NepalChain Credentials Sample Data

This directory contains sample data for testing and demonstrating the NepalChain Credentials system.

## Files

### pilot-graduates-2024.csv
Sample credential data for 15 graduates from pilot universities (TU, KU, Pokhara University).

**Format:**
- studentName: Full name of the student
- studentEmail: University email address
- walletAddress: Ethereum wallet address (test addresses)
- degree: Degree earned
- major: Field of study
- graduationDate: Graduation date (YYYY-MM-DD format)
- gpa: Grade Point Average (optional, 0.00-4.00)

## Usage

### For Universities
1. Download the CSV template
2. Replace with actual student data
3. Ensure wallet addresses are valid Ethereum addresses
4. Upload through the University Dashboard

### For Testing
```bash
# Use the sample file for local testing
cd apps/web
# Upload through http://localhost:3000/university
```

## Data Privacy Note
⚠️ **Never commit files containing real student data to version control**

All sample data in this directory uses fictional names and test wallet addresses for demonstration purposes only.

## Generating Test Wallets

If you need to generate test wallet addresses:

```javascript
const ethers = require('ethers');

// Generate 10 test wallets
for (let i = 0; i < 10; i++) {
  const wallet = ethers.Wallet.createRandom();
  console.log(`Address: ${wallet.address}`);
  console.log(`Private Key: ${wallet.privateKey}\n`);
}
```

## CSV Validation Rules

✅ **Required Fields:**
- studentName
- walletAddress
- degree
- major
- graduationDate

✅ **Optional Fields:**
- studentEmail
- gpa

✅ **Format Requirements:**
- Wallet addresses must start with "0x"
- Wallet addresses must be 42 characters long
- Dates must be in YYYY-MM-DD format
- GPA must be between 0.00 and 4.00

## University-Specific Templates

### Tribhuvan University (TU)
Focus: Comprehensive programs
Common degrees: BSc, MSc, BA, MA, BCom, MCom

### Kathmandu University (KU)  
Focus: Engineering and Management
Common degrees: BE, ME, MBA, BBA

### Pokhara University
Focus: Health Sciences, Engineering, Management
Common degrees: BSc Nursing, MPH, BE, MBA

### CTEVT
Focus: Technical and Vocational Training
Common degrees: Diploma, Certificate programs

## Bulk Upload Tips

1. **Start Small**: Test with 5-10 credentials first
2. **Verify Data**: Double-check wallet addresses and dates
3. **Batch Size**: Limit to 50 credentials per batch for optimal performance
4. **Gas Costs**: Each credential issuance costs gas fees
5. **IPFS Storage**: Metadata automatically uploaded to IPFS

## Support

For assistance with data formatting or bulk uploads:
- Technical Support: admin@nepalchain.edu.np
- University Liaison: Contact your assigned coordinator
- Documentation: See /docs/UNIVERSITY_GUIDE.md
