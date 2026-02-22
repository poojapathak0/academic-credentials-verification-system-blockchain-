'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Download, Share2, QrCode as QrCodeIcon, ExternalLink, Award, Calendar, Building } from 'lucide-react';
import { useWeb3Store } from '../../hooks/useWeb3';
import { useCredentials } from '../../hooks/useCredentials';
import LoadingState from '../../components/LoadingState';
import QRCode from 'qrcode';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function StudentWallet() {
  const { account, isConnected } = useWeb3Store();
  const { credentials, loading, error } = useCredentials(account);
  const [selectedCredential, setSelectedCredential] = useState<any>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    if (selectedCredential) {
      generateQRCode();
    }
  }, [selectedCredential]);

  const generateQRCode = async () => {
    if (!selectedCredential) return;

    const verificationUrl = `${window.location.origin}/verify?tokenId=${selectedCredential.tokenId}&address=${account}`;
    
    try {
      const qr = await QRCode.toDataURL(verificationUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      });
      setQrCodeUrl(qr);
    } catch (err) {
      console.error('Error generating QR code:', err);
    }
  };

  const handleShare = (credential: any) => {
    const verificationUrl = `${window.location.origin}/verify?tokenId=${credential.tokenId}&address=${account}`;
    
    if (navigator.share) {
      navigator.share({
        title: `${credential.degree} - ${credential.studentName}`,
        text: `Verify my academic credential on the blockchain`,
        url: verificationUrl,
      }).catch((err) => console.log('Share cancelled'));
    } else {
      navigator.clipboard.writeText(verificationUrl);
      toast.success('Verification link copied to clipboard!');
    }
  };

  const handleDownload = async (credential: any) => {
    // Create a simple certificate image/PDF
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 20;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Title
    ctx.fillStyle = '#333333';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Academic Credential', canvas.width / 2, 120);

    // Student name
    ctx.font = 'bold 36px Arial';
    ctx.fillText(credential.studentName, canvas.width / 2, 280);

    // Degree
    ctx.font = '28px Arial';
    ctx.fillText(credential.degree, canvas.width / 2, 350);
    ctx.fillText(`Major: ${credential.major}`, canvas.width / 2, 400);

    // Date
    ctx.font = '24px Arial';
    ctx.fillText(
      `Graduation Date: ${format(new Date(credential.graduationDate * 1000), 'MMMM d, yyyy')}`,
      canvas.width / 2,
      480
    );

    // Token ID
    ctx.font = '20px Arial';
    ctx.fillStyle = '#666666';
    ctx.fillText(`Token ID: ${credential.tokenId}`, canvas.width / 2, 550);

    // QR Code
    if (qrCodeUrl) {
      const img = new Image();
      img.src = qrCodeUrl;
      await new Promise((resolve) => {
        img.onload = () => {
          ctx.drawImage(img, canvas.width / 2 - 100, 600, 200, 200);
          resolve(null);
        };
      });
    }

    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${credential.studentName}-${credential.degree}.png`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Certificate downloaded!');
    });
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-12 text-center max-w-md"
        >
          <GraduationCap className="w-16 h-16 text-primary-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">
            Connect Your Wallet
          </h2>
          <p className="text-white/70">
            Please connect your MetaMask wallet to view your academic credentials
          </p>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return <LoadingState message="Loading your credentials..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-dark rounded-3xl p-12 text-center max-w-md">
          <p className="text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            My Credentials
          </h1>
          <p className="text-xl text-white/70">
            Your NFT diplomas and academic achievements
          </p>
        </motion.div>

        {credentials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-3xl p-12 text-center"
          >
            <Award className="w-16 h-16 text-white/30 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">
              No Credentials Yet
            </h3>
            <p className="text-white/70">
              Your academic credentials will appear here once they are issued by your university
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {credentials.map((credential, index) => (
              <motion.div
                key={credential.tokenId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-6 card-hover group cursor-pointer"
                onClick={() => setSelectedCredential(credential)}
              >
                {/* Card Header */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
                  <div className="relative p-6 flex flex-col items-center">
                    <GraduationCap className="w-12 h-12 text-white mb-3" />
                    <div className="text-sm font-mono text-white/50">
                      Token #{credential.tokenId}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white">
                    {credential.degree}
                  </h3>
                  <p className="text-white/70">
                    {credential.major}
                  </p>
                  
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <Calendar className="w-4 h-4" />
                    {format(new Date(credential.graduationDate * 1000), 'MMM d, yyyy')}
                  </div>

                  {credential.revoked && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg px-3 py-2 text-red-400 text-sm">
                      Revoked
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(credential);
                    }}
                    className="flex-1 glass-dark rounded-xl py-2 px-3 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">Share</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCredential(credential);
                    }}
                    className="flex-1 glass-dark rounded-xl py-2 px-3 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <QrCodeIcon className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">QR</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Credential Detail Modal */}
        {selectedCredential && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedCredential(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-dark rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-white">
                  Credential Details
                </h2>
                <button
                  onClick={() => setSelectedCredential(null)}
                  className="text-white/50 hover:text-white transition-colors text-2xl"
                >
                  ×
                </button>
              </div>

              {/* QR Code */}
              {qrCodeUrl && (
                <div className="bg-white rounded-2xl p-4 mb-6 flex justify-center">
                  <img src={qrCodeUrl} alt="QR Code" className="w-64 h-64" />
                </div>
              )}

              {/* Details */}
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-white/50 text-sm mb-1">Student Name</p>
                  <p className="text-white text-lg font-semibold">
                    {selectedCredential.studentName}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-sm mb-1">Degree</p>
                  <p className="text-white text-lg">{selectedCredential.degree}</p>
                </div>

                <div>
                  <p className="text-white/50 text-sm mb-1">Major</p>
                  <p className="text-white text-lg">{selectedCredential.major}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-white/50 text-sm mb-1">Issue Date</p>
                    <p className="text-white">
                      {format(new Date(selectedCredential.issueDate * 1000), 'MMM d, yyyy')}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Graduation Date</p>
                    <p className="text-white">
                      {format(new Date(selectedCredential.graduationDate * 1000), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-white/50 text-sm mb-1">Token ID</p>
                  <p className="text-white font-mono">{selectedCredential.tokenId}</p>
                </div>

                <div>
                  <p className="text-white/50 text-sm mb-1">IPFS Hash</p>
                  <p className="text-white font-mono text-sm break-all">
                    {selectedCredential.ipfsHash}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-sm mb-1">University Issuer</p>
                  <p className="text-white font-mono text-sm break-all">
                    {selectedCredential.universityIssuer}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleDownload(selectedCredential)}
                  className="flex-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl py-3 text-white font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform"
                >
                  <Download className="w-5 h-5" />
                  Download Certificate
                </button>
                <button
                  onClick={() => handleShare(selectedCredential)}
                  className="flex-1 glass rounded-xl py-3 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>

              {/* Verification Link */}
              <a
                href={`/verify?tokenId=${selectedCredential.tokenId}&address=${account}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full glass-dark rounded-xl py-3 text-primary-400 font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Verification Page
              </a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
