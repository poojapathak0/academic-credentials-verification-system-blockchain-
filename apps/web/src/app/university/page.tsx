'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Users, CheckCircle, AlertCircle, Download, Loader2 } from 'lucide-react';
import Papa from 'papaparse';
import { useWeb3Store } from '../../hooks/useWeb3';
import Web3Service from '../../lib/web3';
import IPFSService from '../../lib/ipfs';
import toast from 'react-hot-toast';
import LoadingState, { LoadingOverlay } from '../../components/LoadingState';

interface StudentRecord {
  studentName: string;
  studentEmail: string;
  walletAddress: string;
  degree: string;
  major: string;
  graduationDate: string;
  gpa?: string;
}

export default function UniversityDashboard() {
  const { account, isConnected } = useWeb3Store();
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [mintedCredentials, setMintedCredentials] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast.error('Please upload a CSV file');
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as StudentRecord[];
        
        // Validate data
        const validData = data.filter(row => 
          row.studentName && 
          row.walletAddress && 
          row.degree && 
          row.major &&
          row.graduationDate
        );

        if (validData.length === 0) {
          toast.error('No valid records found in CSV');
          return;
        }

        setStudents(validData);
        toast.success(`Loaded ${validData.length} student records`);
      },
      error: (error) => {
        toast.error(`Error parsing CSV: ${error.message}`);
      },
    });
  };

  const handleBatchMint = async () => {
    if (!isConnected || !account) {
      toast.error('Please connect your wallet');
      return;
    }

    if (students.length === 0) {
      toast.error('Please upload a CSV file first');
      return;
    }

    setIsProcessing(true);
    setProgress({ current: 0, total: students.length });

    try {
      const web3 = Web3Service.getInstance();
      const ipfs = IPFSService.getInstance();

      // Check if connected account is a university
      const isUniversity = await web3.isUniversity(account);
      if (!isUniversity) {
        toast.error('Your account is not registered as a university');
        setIsProcessing(false);
        return;
      }

      // Upload metadata to IPFS
      toast.loading('Uploading metadata to IPFS...');
      
      const ipfsHashes = await ipfs.batchUploadCredentials(
        students.map(s => ({
          name: s.studentName,
          email: s.studentEmail,
          walletAddress: s.walletAddress,
          degree: s.degree,
          major: s.major,
          gpa: s.gpa,
          graduationDate: s.graduationDate,
        })),
        {
          name: 'University Name', // You can make this dynamic
          address: account,
        }
      );

      toast.dismiss();
      toast.loading('Minting credentials on blockchain...');

      // Prepare batch data
      const addresses = students.map(s => s.walletAddress);
      const names = students.map(s => s.studentName);
      const degrees = students.map(s => s.degree);
      const majors = students.map(s => s.major);
      const graduationDates = students.map(s => 
        Math.floor(new Date(s.graduationDate).getTime() / 1000)
      );

      // Batch mint on blockchain
      const receipt = await web3.batchIssueCredentials(
        addresses,
        names,
        degrees,
        majors,
        graduationDates,
        ipfsHashes
      );

      toast.dismiss();
      toast.success(`Successfully minted ${students.length} credentials!`);

      // Store minted credentials
      const minted = students.map((student, index) => ({
        ...student,
        ipfsHash: ipfsHashes[index],
        transactionHash: receipt.hash,
      }));

      setMintedCredentials(prev => [...prev, ...minted]);
      setStudents([]);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

    } catch (error: any) {
      console.error('Error minting credentials:', error);
      toast.error(error.message || 'Failed to mint credentials');
    } finally {
      setIsProcessing(false);
      setProgress({ current: 0, total: 0 });
    }
  };

  const downloadSampleCSV = () => {
    const sample = `studentName,studentEmail,walletAddress,degree,major,graduationDate,gpa
John Doe,john@example.com,0x1234567890123456789012345678901234567890,Bachelor of Science,Computer Science,2024-05-15,3.85
Jane Smith,jane@example.com,0x2345678901234567890123456789012345678901,Master of Arts,Business Administration,2024-05-15,3.92
Bob Johnson,bob@example.com,0x3456789012345678901234567890123456789012,Bachelor of Engineering,Mechanical Engineering,2024-05-15,3.78`;

    const blob = new Blob([sample], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_credentials.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-12 text-center max-w-md"
        >
          <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">
            Wallet Not Connected
          </h2>
          <p className="text-white/70">
            Please connect your MetaMask wallet to access the University Dashboard
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {isProcessing && <LoadingOverlay message={`Minting credentials... ${progress.current}/${progress.total}`} />}
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            University Dashboard
          </h1>
          <p className="text-xl text-white/70">
            Issue academic credentials as NFTs in batch
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Loaded Students</p>
                <p className="text-3xl font-bold text-white">{students.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Total Minted</p>
                <p className="text-3xl font-bold text-white">{mintedCredentials.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Account</p>
                <p className="text-sm font-mono text-white truncate">
                  {account?.substring(0, 10)}...{account?.substring(account.length - 8)}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-3xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Batch Issue Credentials</h2>
          
          <div className="space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-white/70 mb-3 font-medium">
                Upload CSV File
              </label>
              <div className="glass-dark rounded-2xl border-2 border-dashed border-white/20 p-8 text-center hover:border-primary-400 transition-all duration-300">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="csv-upload"
                />
                <label htmlFor="csv-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-white/50 mx-auto mb-4" />
                  <p className="text-white font-medium mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-white/50 text-sm">CSV file with student data</p>
                </label>
              </div>
            </div>

            {/* Download Sample */}
            <button
              onClick={downloadSampleCSV}
              className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Sample CSV Template
            </button>

            {/* Preview Table */}
            {students.length > 0 && (
              <div className="mt-6">
                <h3 className="text-white font-semibold mb-4">
                  Preview ({students.length} students)
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left text-white/70 font-medium py-3 px-4">Name</th>
                        <th className="text-left text-white/70 font-medium py-3 px-4">Email</th>
                        <th className="text-left text-white/70 font-medium py-3 px-4">Degree</th>
                        <th className="text-left text-white/70 font-medium py-3 px-4">Major</th>
                        <th className="text-left text-white/70 font-medium py-3 px-4">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.slice(0, 5).map((student, index) => (
                        <tr key={index} className="border-b border-white/5">
                          <td className="text-white py-3 px-4">{student.studentName}</td>
                          <td className="text-white/70 py-3 px-4">{student.studentEmail}</td>
                          <td className="text-white py-3 px-4">{student.degree}</td>
                          <td className="text-white/70 py-3 px-4">{student.major}</td>
                          <td className="text-white/70 py-3 px-4">{student.graduationDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {students.length > 5 && (
                    <p className="text-white/50 text-sm mt-3 text-center">
                      ... and {students.length - 5} more students
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Mint Button */}
            <button
              onClick={handleBatchMint}
              disabled={students.length === 0 || isProcessing}
              className="w-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl py-4 text-white font-semibold text-lg hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Batch Mint Credentials
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Minted Credentials */}
        {mintedCredentials.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Recently Minted</h2>
            <div className="space-y-3">
              {mintedCredentials.slice().reverse().slice(0, 10).map((cred, index) => (
                <div key={index} className="glass-dark rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{cred.studentName}</p>
                    <p className="text-white/50 text-sm">{cred.degree} - {cred.major}</p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
