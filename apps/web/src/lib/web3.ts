import { BrowserProvider, Contract, formatEther, parseEther } from 'ethers';
import contractData from '../contracts/AcademicCredential.json';

export interface IWeb3Context {
  provider: BrowserProvider | null;
  signer: any;
  contract: Contract | null;
  account: string | null;
  chainId: number | null;
  isConnected: boolean;
}

export class Web3Service {
  private static instance: Web3Service;
  private provider: BrowserProvider | null = null;
  private signer: any = null;
  private contract: Contract | null = null;
  private account: string | null = null;
  private chainId: number | null = null;

  private constructor() {}

  static getInstance(): Web3Service {
    if (!Web3Service.instance) {
      Web3Service.instance = new Web3Service();
    }
    return Web3Service.instance;
  }

  async connectWallet(): Promise<IWeb3Context> {
    if (typeof window.ethereum === 'undefined') {
      throw new Error('MetaMask is not installed');
    }

    try {
      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });

      this.provider = new BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      this.account = accounts[0];

      const network = await this.provider.getNetwork();
      this.chainId = Number(network.chainId);

      // Initialize contract
      const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || contractData.address;
      this.contract = new Contract(contractAddress, contractData.abi, this.signer);

      // Check if we're on the right network
      const targetChainId = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '80001');
      if (this.chainId !== targetChainId) {
        await this.switchNetwork(targetChainId);
      }

      return this.getContext();
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      throw new Error(error.message || 'Failed to connect wallet');
    }
  }

  async switchNetwork(chainId: number): Promise<void> {
    if (!window.ethereum) throw new Error('MetaMask not found');

    const chainIdHex = `0x${chainId.toString(16)}`;
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: chainIdHex }],
      });
    } catch (switchError: any) {
      // Chain not added yet
      if (switchError.code === 4902) {
        const networkParams = this.getNetworkParams(chainId);
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [networkParams],
        });
      } else {
        throw switchError;
      }
    }
  }

  private getNetworkParams(chainId: number): any {
    const networks: any = {
      80001: {
        chainId: '0x13881',
        chainName: 'Polygon Mumbai Testnet',
        nativeCurrency: {
          name: 'MATIC',
          symbol: 'MATIC',
          decimals: 18,
        },
        rpcUrls: ['https://rpc-mumbai.maticvigil.com'],
        blockExplorerUrls: ['https://mumbai.polygonscan.com/'],
      },
      137: {
        chainId: '0x89',
        chainName: 'Polygon Mainnet',
        nativeCurrency: {
          name: 'MATIC',
          symbol: 'MATIC',
          decimals: 18,
        },
        rpcUrls: ['https://polygon-rpc.com'],
        blockExplorerUrls: ['https://polygonscan.com/'],
      },
    };

    return networks[chainId] || networks[80001];
  }

  getContext(): IWeb3Context {
    return {
      provider: this.provider,
      signer: this.signer,
      contract: this.contract,
      account: this.account,
      chainId: this.chainId,
      isConnected: !!this.account,
    };
  }

  async disconnect(): Promise<void> {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.account = null;
    this.chainId = null;
  }

  // Contract Methods
  async issueCredential(
    studentAddress: string,
    studentName: string,
    degree: string,
    major: string,
    graduationDate: number,
    ipfsHash: string
  ): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const tx = await this.contract.issueCredential(
      studentAddress,
      studentName,
      degree,
      major,
      graduationDate,
      ipfsHash
    );
    
    return await tx.wait();
  }

  async batchIssueCredentials(
    studentAddresses: string[],
    studentNames: string[],
    degrees: string[],
    majors: string[],
    graduationDates: number[],
    ipfsHashes: string[]
  ): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const tx = await this.contract.batchIssueCredentials(
      studentAddresses,
      studentNames,
      degrees,
      majors,
      graduationDates,
      ipfsHashes
    );
    
    return await tx.wait();
  }

  async getStudentCredentials(studentAddress: string): Promise<any[]> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const tokenIds = await this.contract.getStudentCredentials(studentAddress);
    return tokenIds.map((id: bigint) => Number(id));
  }

  async getCredentialMetadata(tokenId: number): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    return await this.contract.getCredentialMetadata(tokenId);
  }

  async verifyCredential(tokenId: number): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const [isValid, credentialData, universityData] = await this.contract.verifyCredential(tokenId);
    
    return {
      isValid,
      credential: {
        studentName: credentialData.studentName,
        degree: credentialData.degree,
        major: credentialData.major,
        issueDate: Number(credentialData.issueDate),
        graduationDate: Number(credentialData.graduationDate),
        ipfsHash: credentialData.ipfsHash,
        universityIssuer: credentialData.universityIssuer,
        revoked: credentialData.revoked,
      },
      university: {
        name: universityData.name,
        logoUrl: universityData.logoUrl,
        isVerified: universityData.isVerified,
        registeredDate: Number(universityData.registeredDate),
      },
    };
  }

  async revokeCredential(tokenId: number): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const tx = await this.contract.revokeCredential(tokenId);
    return await tx.wait();
  }

  async registerUniversity(
    universityAddress: string,
    name: string,
    nameNepali: string,
    logoUrl: string,
    registrationNumber: string,
    location: string
  ): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const tx = await this.contract.registerUniversity(
      universityAddress, 
      name, 
      nameNepali,
      logoUrl, 
      registrationNumber,
      location
    );
    return await tx.wait();
  }

  async updateUniversityInfo(
    universityAddress: string,
    name: string,
    nameNepali: string,
    logoUrl: string,
    location: string
  ): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const tx = await this.contract.updateUniversityInfo(
      universityAddress,
      name,
      nameNepali,
      logoUrl,
      location
    );
    return await tx.wait();
  }

  async isUniversity(address: string): Promise<boolean> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    return await this.contract.isUniversity(address);
  }

  async isAdmin(address: string): Promise<boolean> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const ADMIN_ROLE = await this.contract.ADMIN_ROLE();
    return await this.contract.hasRole(ADMIN_ROLE, address);
  }

  async totalCredentialsIssued(): Promise<number> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const total = await this.contract.totalCredentialsIssued();
    return Number(total);
  }

  async getSystemStatistics(): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const [totalCredentials, totalUniversities, totalVerifications] = 
      await this.contract.getSystemStatistics();
    
    return {
      totalCredentials: Number(totalCredentials),
      totalUniversities: Number(totalUniversities),
      totalVerifications: Number(totalVerifications),
    };
  }

  async getUniversityAnalytics(universityAddress: string): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const analytics = await this.contract.getUniversityAnalytics(universityAddress);
    
    return {
      totalIssuances: Number(analytics.totalIssuances),
      totalVerifications: Number(analytics.totalVerifications),
      totalRevocations: Number(analytics.totalRevocations),
      lastUpdated: Number(analytics.lastUpdated),
    };
  }

  async getUniversityInfo(universityAddress: string): Promise<any> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const info = await this.contract.universities(universityAddress);
    
    return {
      name: info.name,
      nameNepali: info.nameNepali,
      logoUrl: info.logoUrl,
      registrationNumber: info.registrationNumber,
      location: info.location,
      isVerified: info.isVerified,
      registeredDate: Number(info.registeredDate),
      totalCredentialsIssued: Number(info.totalCredentialsIssued),
    };
  }

  async getAllUniversities(): Promise<any[]> {
    // Note: This is a placeholder - in production, you'd need to:
    // 1. Emit events when universities are registered
    // 2. Use The Graph or similar indexer to query events
    // 3. Or maintain an off-chain database
    
    // For now, return empty array with note to implement
    console.warn('getAllUniversities: Implement event indexing for production');
    return [];
  }

  async getVerificationCount(tokenId: number): Promise<number> {
    if (!this.contract) throw new Error('Contract not initialized');
    
    const count = await this.contract.getVerificationCount(tokenId);
    return Number(count);
  }
}

// Window ethereum type extension
declare global {
  interface Window {
    ethereum?: any;
  }
}

export default Web3Service;
