# 🏫 University Guide - NepalChain Credentials

Complete guide for university administrators to issue and manage blockchain credentials.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Dashboard Overview](#dashboard-overview)
3. [Issuing Credentials](#issuing-credentials)
4. [Managing Issued Credentials](#managing-credentials)
5. [Handling Revocations](#revocations)
6. [Best Practices](#best-practices)
7. [Troubleshooting](#troubleshooting)
8. [FAQ](#faq)

---

## Getting Started

### Prerequisites

1. **Wallet Registration**
   - Your university must be registered by MoEST/UGC admin
   - You'll receive a wallet address (0x...)
   - Install MetaMask: https://metamask.io

2. **Funding Your Wallet**
   - Minimum balance: 5 MATIC
   - Each credential issuance costs ~0.05 MATIC
   - Contact admin for initial funding

3. **Training**
   - Complete NepalChain orientation
   - Review video tutorials
   - Practice with test environment

### First Login

1. Open https://credentials.gov.np/university
2. Click "Connect Wallet"
3. Select MetaMask
4. Approve connection
5. You'll see the University Dashboard

---

## Dashboard Overview

### Main Sections

#### 1. Statistics Card
- **Total Issued**: Credentials issued by your university
- **Pending**: Credentials awaiting blockchain confirmation
- **Verified**: Number of times your credentials were verified
- **Active**: Currently valid credentials

#### 2. Quick Actions
- **Upload CSV**: Bulk credential issuance
- **Single Issue**: Issue individual credential
- **View History**: Past issuances
- **Download Report**: Export statistics

#### 3. Recent Activity
- Real-time feed of issuance and verification events
- Transaction status
- Error notifications

---

## Issuing Credentials

### Method 1: Bulk Upload (CSV) - Recommended

#### Step 1: Prepare Student Data

Create a CSV file with these columns:

```csv
studentName,studentEmail,walletAddress,degree,major,graduationDate,gpa
Ram Kumar Sharma,ram@tu.edu.np,0x123...,Bachelor of Science,Computer Science,2024-05-15,3.85
Sita Devi Poudel,sita@ku.edu.np,0x456...,Master of Arts,Business Administration,2024-06-20,3.92
```

**Required Fields**:
- `studentName`: Full name as on official records
- `walletAddress`: Student's Ethereum wallet address (must start with 0x)
- `degree`: Full degree name (e.g., "Bachelor of Science")
- `major`: Field of study
- `graduationDate`: Format YYYY-MM-DD

**Optional Fields**:
- `studentEmail`: Contact email
- `gpa`: Grade point average (0.00-4.00)

**Tips**:
- Use Excel/Google Sheets to create CSV
- Export as "CSV (Comma delimited)"
- Maximum 100 records per file recommended
- Validate wallet addresses before upload

#### Step 2: Upload CSV

1. Click **"Upload CSV"** button
2. Select your prepared CSV file
3. System validates data:
   - ✓ Valid wallet addresses
   - ✓ Required fields present
   - ✓ Date formats correct
4. Review preview of records
5. Fix any errors if shown

#### Step 3: Confirm Issuance

1. Review the summary:
   - Number of credentials: XX
   - Estimated cost: XX MATIC
   - Estimated time: XX minutes
2. Click **"Issue Credentials"**
3. MetaMask popup appears
4. Review transaction details
5. Click **"Confirm"** in MetaMask

#### Step 4: Monitor Progress

- Progress bar shows upload status
- Each credential is:
  1. Metadata uploaded to IPFS (10-30 seconds)
  2. Smart contract minting (blockchain confirmation)
  3. Student notification sent (if email provided)
- Total time: 5-15 minutes for 50 credentials

#### Step 5: Verification

- After completion, you'll see:
  - ✓ Success: XX credentials issued
  - Transaction hash: 0xABC...
  - View on PolygonScan (link)
- Students can now view credentials in their wallets

---

### Method 2: Single Credential Issuance

For individual degrees or corrections:

1. Click **"Single Issue"**
2. Fill form:
   - Student Name
   - Wallet Address
   - Degree
   - Major
   - Graduation Date
   - GPA (optional)
3. Click **"Preview"**
4. Review credential details
5. Click **"Issue"**
6. Confirm in MetaMask
7. Wait for confirmation (1-2 minutes)

---

## Managing Credentials

### View Issued Credentials

1. Go to **"Credential History"** tab
2. Filter by:
   - Date range
   - Degree type
   - Student name
   - Status (Active/Revoked)

### Search for a Credential

1. Enter Token ID or student wallet address
2. View credential details:
   - Student information
   - Issue date
   - Verification count
   - Status
   - IPFS metadata link

### Download Reports

#### Monthly Report
1. Click **"Download Report"**
2. Select month
3. Choose format (CSV/PDF)
4. Report includes:
   - Credentials issued
   - Verification statistics
   - Gas costs
   - Active vs revoked

#### Custom Report
1. Set date range
2. Select filters
3. Export data

---

## Handling Revocations

### When to Revoke

Revoke a credential when:
- ✓ Fraud discovered (fake documents submitted)
- ✓ Administrative error (wrong details)
- ✓ Degree rescinded by university
- ✗ DO NOT revoke for: Minor typos (issue corrected version instead)

### Revocation Process

#### Step 1: Locate Credential
1. Go to **"Credential History"**
2. Search for the credential
3. Click **"View Details"**

#### Step 2: Initiate Revocation
1. Click **"Revoke Credential"** (red button)
2. System shows warning:
   ```
   ⚠️ WARNING: Revocation is permanent and public
   - Student will be notified
   - Verifiers will see "REVOKED" status
   - Cannot be undone
   ```
3. Enter revocation reason (required)
4. Check confirmation box

#### Step 3: Confirm Transaction
1. Click **"Confirm Revocation"**
2. MetaMask popup appears
3. Review transaction
4. Confirm (costs ~0.02 MATIC)

#### Step 4: Notification
- Student receives revocation notice
- Reason recorded on blockchain
- Audit trail maintained

### Post-Revocation

- Credential shows as "REVOKED" in all verifications
- Original data remains visible (transparency)
- Issue new credential if correction needed

---

## Best Practices

### Data Quality

✅ **DO**:
- Verify student wallet addresses before submission
- Use official degree names from university records
- Double-check graduation dates
- Keep master record of issued credentials
- Test with sample data first

❌ **DON'T**:
- Upload without validation
- Use personal wallet addresses for students
- Issue credentials before final grades confirmed
- Revoke without proper investigation

### Security

✅ **DO**:
- Keep wallet private keys secure (never share!)
- Use university-owned email for wallet setup
- Enable 2FA on MetaMask
- Verify transaction details before confirming
- Log out after each session

❌ **DON'T**:
- Share MetaMask password
- Use personal wallet for official issuance
- Approve suspicious transactions
- Store private keys in email/cloud

### Efficiency

**Batch Processing**:
- Group credentials by graduation ceremony
- Issue in batches of 50-100
- Schedule during low gas periods
- Use university's Wi-Fi (faster IPFS upload)

**Timing**:
- Issue within 1 week of graduation
- Process during business hours (support available)
- Avoid peak blockchain congestion (check gas prices)

### Communication

**With Students**:
- Announce NepalChain system before graduation
- Provide wallet setup guide
- Offer helpdesk for wallet creation
- Send email notification after issuance

**With Employers**:
- Promote verification system
- Share QR verification guide
- Offer integration support

---

## Troubleshooting

### Issue: CSV Upload Fails

**Error**: "Invalid wallet address in row X"

**Solution**:
1. Check wallet address format (must be 0x + 40 characters)
2. Ensure no extra spaces
3. Verify address is valid Ethereum address

**Error**: "Date format incorrect"

**Solution**:
- Use YYYY-MM-DD format
- Example: 2024-05-15 (not 15/05/2024)

### Issue: Transaction Rejected

**Error**: "Insufficient funds"

**Solution**:
- Check wallet balance (need ~0.05 MATIC per credential)
- Request funding from university finance/admin

**Error**: "Gas price too high"

**Solution**:
- Wait for lower gas prices
- Check: https://polygonscan.com/gastracker
- Retry during off-peak hours

### Issue: Slow IPFS Upload

**Symptom**: Upload stuck at "Uploading metadata..."

**Solution**:
1. Check internet connection
2. Verify Pinata service status
3. Try smaller batch (20-30 credentials)
4. Contact support if persists

### Issue: Student Can't See Credential

**Checklist**:
1. ✓ Correct wallet address used?
2. ✓ Student connected to Polygon network?
3. ✓ Transaction confirmed? (check PolygonScan)
4. ✓ Student refreshed page?

**Solution**:
- Share transaction hash with student
- Guide them to verify on PolygonScan
- Ensure correct network in MetaMask

---

## FAQ

### Q: How much does it cost to issue credentials?

**A**: Approximately 0.05 MATIC per credential (about NPR 5-10). Costs vary with network gas prices.

### Q: How long does issuance take?

**A**: 
- Single credential: 1-2 minutes
- 50 credentials batch: 10-15 minutes
- 100 credentials batch: 20-30 minutes

### Q: Can we edit a credential after issuance?

**A**: No, blockchain records are immutable. If correction needed:
1. Revoke incorrect credential
2. Issue new corrected credential
3. Notify student

### Q: What if we run out of MATIC?

**A**: Contact university admin or MoEST coordinator for wallet funding. Keep minimum 5 MATIC balance.

### Q: Are credentials truly tamper-proof?

**A**: Yes! Once issued:
- Stored on blockchain (cannot be altered)
- IPFS metadata is content-addressed (changes detectable)
- Cryptographically signed by university
- Verifiable by anyone, anytime

### Q: Can students transfer credentials to another wallet?

**A**: No, credentials are non-transferable NFTs (soul-bound). They stay with the original wallet address.

### Q: What happens if a student loses wallet access?

**A**: Contact NepalChain support. Options:
1. Student recovers wallet (recommended)
2. Re-issue to new wallet address
3. Provide paper certificate as backup

### Q: How do employers verify?

**A**: Three methods:
1. Scan QR code from student's credential
2. Enter token ID at verification portal
3. Check wallet address on blockchain

### Q: Is internet required for verification?

**A**: Yes, verifier needs internet to check blockchain and IPFS. But credential data is always accessible online.

### Q: Can we issue credentials for past graduates?

**A**: Yes! You can:
1. Digitize legacy records
2. Create CSV with historical data
3. Issue retrospectively
4. Note: Ensure accurate wallet addresses from alumni

---

## Support Contacts

### Technical Support
- **Email**: university-support@nepalchain.edu.np
- **Phone**: +977-XXX-XXXX (9 AM - 5 PM)
- **WhatsApp**: +977-XXX-XXXX

### Help Desk
- **Online Chat**: credentials.gov.np/chat
- **Video Tutorials**: credentials.gov.np/tutorials
- **User Guide PDF**: credentials.gov.np/guide

### Emergency Contact
- **24/7 Hotline**: +977-XXX-XXXX
- **Email**: emergency@nepalchain.edu.np

### Training
- **Workshops**: Monthly training sessions
- **Webinars**: Weekly Q&A sessions
- **On-site Training**: Available upon request

---

## Additional Resources

### Video Tutorials
1. Getting Started (5 min)
2. CSV Preparation (10 min)
3. Bulk Issuance (15 min)
4. Revocation Process (8 min)
5. Best Practices (12 min)

### Downloads
- CSV Template: [download]
- User Manual PDF: [download]
- Quick Reference Card: [download]
- Sample Data: [download]

### Related Documents
- [Student Guide](STUDENT_GUIDE.md)
- [Employer Verification Guide](EMPLOYER_GUIDE.md)
- [Technical Documentation](ARCHITECTURE.md)
- [Deployment Guide](DEPLOYMENT.md)

---

**Guide Version**: 1.0
**Last Updated**: January 2026
**For**: Pilot Universities (TU, KU, Pokhara University, CTEVT)

© 2026 NepalChain Credentials - Ministry of Education, Science and Technology
