'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, CheckCircle, XCircle, Scan, Building, Award, Calendar, Hash, ExternalLink } from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';
import Web3Service from '../../lib/web3';
import IPFSService from '../../lib/ipfs';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import LoadingState from '../../components/LoadingState';

export default function VerifyCredential() {
  const [searchInput, setSearchInput] = useState('');
  const [scanning, setScanning] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [metadata, setMetadata] = useState<any>(null);
  const [scanner, setScanner] = useState<Html5Qrcode | null>(null);

  useEffect(() => {
    // Check for URL parameters
    const params = new URLSearchParams(window.location.search);
    const tokenId = params.get('tokenId');
    const address = params.get('address');

    if (tokenId) {
      verifyCredential(tokenId);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (scanner) {
        scanner.stop().catch(console.error);
      }
    };
  }, [scanner]);

  const verifyCredential = async (input: string) => {
    setVerifying(true);
    setResult(null);
    setMetadata(null);

    try {
      const web3 = Web3Service.getInstance();
      
      // Try to connect (read-only operations don't need wallet connection for verification)
      try {
        await web3.connectWallet();
      } catch (err) {
        // Continue with provider if available
        console.log('Continuing without wallet connection');
      }

      // Parse input - could be token ID or URL
      let tokenId: number;
      
      if (input.includes('tokenId=')) {
        const match = input.match(/tokenId=(\d+)/);
        tokenId = match ? parseInt(match[1]) : parseInt(input);
      } else {
        tokenId = parseInt(input);
      }

      if (isNaN(tokenId)) {
        toast.error('Invalid token ID');
        setVerifying(false);
        return;
      }

      // Verify on blockchain
      const verification = await web3.verifyCredential(tokenId);
      
      setResult({
        isValid: verification.isValid,
        credential: verification.credential,
        university: verification.university,
        tokenId,
      });

      // Fetch IPFS metadata
      try {
        const ipfs = IPFSService.getInstance();
        const ipfsMetadata = await ipfs.getMetadata(verification.credential.ipfsHash);
        setMetadata(ipfsMetadata);
      } catch (err) {
        console.error('Error fetching IPFS metadata:', err);
      }

      toast.success('Credential verified successfully!');
    } catch (error: any) {
      console.error('Verification error:', error);
      toast.error(error.message || 'Failed to verify credential');
      setResult({ isValid: false, error: error.message });
    } finally {
      setVerifying(false);
    }
  };

  const handleVerify = () => {
    if (!searchInput.trim()) {
      toast.error('Please enter a token ID or verification URL');
      return;
    }
    verifyCredential(searchInput);
  };

  const startQRScanner = async () => {
    setScanning(true);
    
    try {
      const html5QrCode = new Html5Qrcode('qr-reader');
      setScanner(html5QrCode);

      await html5QrCode.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          html5QrCode.stop();
          setScanning(false);
          setSearchInput(decodedText);
          verifyCredential(decodedText);
        },
        (errorMessage) => {
          // Ignore scan errors
        }
      );
    } catch (err: any) {
      console.error('QR Scanner error:', err);
      toast.error('Failed to start camera. Please enter token ID manually.');
      setScanning(false);
    }
  };

  const stopQRScanner = () => {
    if (scanner) {
      scanner.stop();
      setScanning(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl flex items-center justify-center">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Verify Credential
          </h1>
          <p className="text-xl text-white/70">
            Instantly validate academic credentials on the blockchain
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-8 mb-8"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-white/70 mb-3 font-medium">
                Enter Token ID or Verification URL
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
                  placeholder="e.g., 1 or https://..."
                  className="flex-1 glass-dark rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={handleVerify}
                  disabled={verifying}
                  className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl px-6 py-3 text-white font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  Verify
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 glass-dark rounded-full text-white/50">OR</span>
              </div>
            </div>

            {/* QR Scanner */}
            <div>
              {!scanning ? (
                <button
                  onClick={startQRScanner}
                  className="w-full glass-dark rounded-xl py-4 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-3"
                >
                  <Scan className="w-5 h-5" />
                  Scan QR Code
                </button>
              ) : (
                <div className="space-y-4">
                  <div id="qr-reader" className="rounded-xl overflow-hidden"></div>
                  <button
                    onClick={stopQRScanner}
                    className="w-full glass-dark rounded-xl py-3 text-white font-medium hover:bg-white/10 transition-colors"
                  >
                    Cancel Scanning
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Verifying State */}
        {verifying && <LoadingState message="Verifying credential on blockchain..." />}

        {/* Verification Result */}
        {result && !verifying && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`glass rounded-3xl p-8 ${
              result.isValid ? 'border-2 border-green-500/50' : 'border-2 border-red-500/50'
            }`}
          >
            {/* Status Header */}
            <div className="flex items-center justify-center mb-8">
              {result.isValid ? (
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">Valid Credential</h2>
                    <p className="text-green-400">Verified on blockchain</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                    <XCircle className="w-8 h-8 text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">Invalid Credential</h2>
                    <p className="text-red-400">
                      {result.credential?.revoked ? 'This credential has been revoked' : 'Could not verify credential'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Credential Details */}
            {result.isValid && result.credential && (
              <div className="space-y-6">
                {/* Main Info Card */}
                <div className="glass-dark rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {result.credential.studentName}
                      </h3>
                      <div className="flex items-center gap-2 text-white/70">
                        <Award className="w-4 h-4" />
                        <span>{result.credential.degree}</span>
                      </div>
                    </div>
                    {metadata?.image && (
                      <img 
                        src={metadata.image} 
                        alt="University Logo" 
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/50 text-sm mb-1">Major</p>
                      <p className="text-white font-medium">{result.credential.major}</p>
                    </div>

                    <div>
                      <p className="text-white/50 text-sm mb-1">Graduation Date</p>
                      <p className="text-white font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(result.credential.graduationDate * 1000), 'MMMM d, yyyy')}
                      </p>
                    </div>

                    <div>
                      <p className="text-white/50 text-sm mb-1">Issue Date</p>
                      <p className="text-white font-medium">
                        {format(new Date(result.credential.issueDate * 1000), 'MMMM d, yyyy')}
                      </p>
                    </div>

                    <div>
                      <p className="text-white/50 text-sm mb-1">Token ID</p>
                      <p className="text-white font-medium flex items-center gap-2">
                        <Hash className="w-4 h-4" />
                        {result.tokenId}
                      </p>
                    </div>
                  </div>
                </div>

                {/* University Info */}
                {result.university && (
                  <div className="glass-dark rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Building className="w-6 h-6 text-primary-400" />
                      <h4 className="text-xl font-bold text-white">Issuing University</h4>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-white/50 text-sm mb-1">University Name</p>
                        <p className="text-white font-medium">{result.university.name}</p>
                      </div>
                      <div>
                        <p className="text-white/50 text-sm mb-1">Issuer Address</p>
                        <p className="text-white font-mono text-sm break-all">
                          {result.credential.universityIssuer}
                        </p>
                      </div>
                      <div>
                        <p className="text-white/50 text-sm mb-1">Verification Status</p>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-green-400">Verified University</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Blockchain Info */}
                <div className="glass-dark rounded-2xl p-6">
                  <h4 className="text-lg font-bold text-white mb-4">Blockchain Details</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-white/50 text-sm mb-1">IPFS Hash</p>
                      <div className="flex items-center gap-2">
                        <p className="text-white font-mono text-sm break-all flex-1">
                          {result.credential.ipfsHash}
                        </p>
                        <a
                          href={IPFSService.getInstance().getGatewayUrl(result.credential.ipfsHash)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-400 hover:text-primary-300"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metadata from IPFS */}
                {metadata && metadata.attributes && (
                  <div className="glass-dark rounded-2xl p-6">
                    <h4 className="text-lg font-bold text-white mb-4">Additional Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {metadata.attributes.gpa && (
                        <div>
                          <p className="text-white/50 text-sm mb-1">GPA</p>
                          <p className="text-white font-medium">{metadata.attributes.gpa}</p>
                        </div>
                      )}
                      {metadata.attributes.studentEmail && (
                        <div>
                          <p className="text-white/50 text-sm mb-1">Student Email</p>
                          <p className="text-white font-medium">{metadata.attributes.studentEmail}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
