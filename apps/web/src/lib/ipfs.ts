import axios from 'axios';

export interface ICredentialMetadata {
  name: string;
  description: string;
  image: string;
  attributes: {
    studentName: string;
    studentEmail: string;
    degree: string;
    major: string;
    gpa?: string;
    graduationDate: string;
    issueDate: string;
    university: string;
    credentialType: string;
  };
  // Blockcerts standard fields
  '@context': string[];
  type: string[];
  issuer: {
    id: string;
    name: string;
    url?: string;
    image?: string;
  };
  issuanceDate: string;
  credentialSubject: {
    id: string;
    name: string;
    degree: {
      type: string;
      name: string;
    };
  };
}

export class IPFSService {
  private static instance: IPFSService;
  private pinataApiKey: string;
  private pinataSecretKey: string;
  private pinataEndpoint = 'https://api.pinata.cloud';

  private constructor() {
    this.pinataApiKey = process.env.NEXT_PUBLIC_PINATA_API_KEY || '';
    this.pinataSecretKey = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY || '';
  }

  static getInstance(): IPFSService {
    if (!IPFSService.instance) {
      IPFSService.instance = new IPFSService();
    }
    return IPFSService.instance;
  }

  /**
   * Upload credential metadata to IPFS following Blockcerts standard
   */
  async uploadCredentialMetadata(
    studentData: {
      name: string;
      email: string;
      walletAddress: string;
      degree: string;
      major: string;
      gpa?: string;
      graduationDate: string;
    },
    universityData: {
      name: string;
      address: string;
      logoUrl?: string;
    }
  ): Promise<string> {
    const metadata: ICredentialMetadata = {
      name: `${studentData.degree} - ${studentData.name}`,
      description: `Academic credential for ${studentData.name} from ${universityData.name}`,
      image: universityData.logoUrl || 'https://via.placeholder.com/500x300?text=Academic+Credential',
      
      // Standard NFT attributes
      attributes: {
        studentName: studentData.name,
        studentEmail: studentData.email,
        degree: studentData.degree,
        major: studentData.major,
        gpa: studentData.gpa || 'N/A',
        graduationDate: studentData.graduationDate,
        issueDate: new Date().toISOString(),
        university: universityData.name,
        credentialType: 'Academic Credential',
      },

      // Blockcerts standard fields
      '@context': [
        'https://www.w3.org/2018/credentials/v1',
        'https://w3id.org/blockcerts/v3',
      ],
      type: ['VerifiableCredential', 'BlockcertsCredential'],
      issuer: {
        id: universityData.address,
        name: universityData.name,
        url: `https://university.example.com`,
        image: universityData.logoUrl,
      },
      issuanceDate: new Date().toISOString(),
      credentialSubject: {
        id: studentData.walletAddress,
        name: studentData.name,
        degree: {
          type: studentData.degree,
          name: studentData.major,
        },
      },
    };

    try {
      // If Pinata keys are configured, use Pinata
      if (this.pinataApiKey && this.pinataSecretKey) {
        return await this.uploadToPinata(metadata);
      } else {
        // Fallback to mock IPFS hash for development
        console.warn('Pinata keys not configured. Using mock IPFS hash.');
        return this.generateMockHash(metadata);
      }
    } catch (error) {
      console.error('Error uploading to IPFS:', error);
      // Fallback to mock hash
      return this.generateMockHash(metadata);
    }
  }

  private async uploadToPinata(metadata: ICredentialMetadata): Promise<string> {
    const url = `${this.pinataEndpoint}/pinning/pinJSONToIPFS`;
    
    const response = await axios.post(url, metadata, {
      headers: {
        'Content-Type': 'application/json',
        pinata_api_key: this.pinataApiKey,
        pinata_secret_api_key: this.pinataSecretKey,
      },
    });

    return response.data.IpfsHash;
  }

  private generateMockHash(metadata: ICredentialMetadata): string {
    // Generate a deterministic hash based on content for development
    const content = JSON.stringify(metadata);
    let hash = 0;
    for (let i = 0; i < content.length; i++) {
      const char = content.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    
    const mockHash = `Qm${Math.abs(hash).toString(36).padStart(44, '0').substring(0, 44)}`;
    
    // Store in localStorage for retrieval
    if (typeof window !== 'undefined') {
      localStorage.setItem(`ipfs_${mockHash}`, JSON.stringify(metadata));
    }
    
    return mockHash;
  }

  /**
   * Retrieve metadata from IPFS
   */
  async getMetadata(ipfsHash: string): Promise<ICredentialMetadata | null> {
    try {
      // Try to get from Pinata gateway
      const gatewayUrl = `https://gateway.pinata.cloud/ipfs/${ipfsHash}`;
      const response = await axios.get(gatewayUrl, { timeout: 5000 });
      return response.data;
    } catch (error) {
      // Fallback to localStorage for mock hashes
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(`ipfs_${ipfsHash}`);
        if (stored) {
          return JSON.parse(stored);
        }
      }
      
      // Try public IPFS gateway
      try {
        const publicUrl = `https://ipfs.io/ipfs/${ipfsHash}`;
        const response = await axios.get(publicUrl, { timeout: 5000 });
        return response.data;
      } catch (err) {
        console.error('Error fetching from IPFS:', err);
        return null;
      }
    }
  }

  /**
   * Batch upload credentials
   */
  async batchUploadCredentials(
    studentsData: Array<{
      name: string;
      email: string;
      walletAddress: string;
      degree: string;
      major: string;
      gpa?: string;
      graduationDate: string;
    }>,
    universityData: {
      name: string;
      address: string;
      logoUrl?: string;
    }
  ): Promise<string[]> {
    const uploadPromises = studentsData.map(student =>
      this.uploadCredentialMetadata(student, universityData)
    );

    return await Promise.all(uploadPromises);
  }

  /**
   * Generate IPFS gateway URL
   */
  getGatewayUrl(ipfsHash: string): string {
    return `${process.env.NEXT_PUBLIC_IPFS_GATEWAY || 'https://ipfs.io/ipfs/'}${ipfsHash}`;
  }
}

export default IPFSService;
