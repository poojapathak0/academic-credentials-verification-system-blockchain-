import { useState, useEffect } from 'react';
import Web3Service from '../lib/web3';

export interface Credential {
  tokenId: number;
  studentName: string;
  degree: string;
  major: string;
  issueDate: number;
  graduationDate: number;
  ipfsHash: string;
  universityIssuer: string;
  revoked: boolean;
  metadata?: any;
}

export function useCredentials(address: string | null) {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (address) {
      fetchCredentials();
    }
  }, [address]);

  const fetchCredentials = async () => {
    if (!address) return;
    
    setLoading(true);
    setError(null);

    try {
      const web3 = Web3Service.getInstance();
      const tokenIds = await web3.getStudentCredentials(address);

      const credentialPromises = tokenIds.map(async (tokenId) => {
        const metadata = await web3.getCredentialMetadata(tokenId);
        return {
          tokenId,
          studentName: metadata.studentName,
          degree: metadata.degree,
          major: metadata.major,
          issueDate: Number(metadata.issueDate),
          graduationDate: Number(metadata.graduationDate),
          ipfsHash: metadata.ipfsHash,
          universityIssuer: metadata.universityIssuer,
          revoked: metadata.revoked,
        };
      });

      const creds = await Promise.all(credentialPromises);
      setCredentials(creds);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => fetchCredentials();

  return { credentials, loading, error, refresh };
}
