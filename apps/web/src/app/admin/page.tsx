'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Users, 
  Award, 
  TrendingUp, 
  Shield, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Activity,
  BarChart3,
  PieChart,
  Settings
} from 'lucide-react';
import { useWeb3Store } from '../../hooks/useWeb3';
import Web3Service from '../../lib/web3';
import LoadingState from '../../components/LoadingState';
import toast from 'react-hot-toast';

interface UniversityData {
  address: string;
  name: string;
  nameNepali: string;
  location: string;
  registrationNumber: string;
  totalCredentials: number;
  isVerified: boolean;
}

interface SystemStats {
  totalCredentials: number;
  totalUniversities: number;
  totalVerifications: number;
  recentActivity: any[];
}

export default function AdminDashboard() {
  const { account, isConnected } = useWeb3Store();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [universities, setUniversities] = useState<UniversityData[]>([]);
  const [systemStats, setSystemStats] = useState<SystemStats | null>(null);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'universities' | 'analytics'>('overview');
  
  // Registration form state
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    name: '',
    nameNepali: '',
    location: '',
    registrationNumber: '',
    logoUrl: ''
  });

  useEffect(() => {
    if (isConnected && account) {
      checkAdminStatus();
    }
  }, [isConnected, account]);

  const checkAdminStatus = async () => {
    try {
      const web3 = Web3Service.getInstance();
      const hasAdminRole = await web3.isAdmin(account!);
      setIsAdmin(hasAdminRole);
      
      if (hasAdminRole) {
        await loadDashboardData();
      } else {
        toast.error('You do not have admin privileges');
      }
    } catch (error: any) {
      console.error('Error checking admin status:', error);
      toast.error('Failed to verify admin status');
    } finally {
      setLoading(false);
    }
  };

  const loadDashboardData = async () => {
    try {
      const web3 = Web3Service.getInstance();
      
      // Load system statistics
      const stats = await web3.getSystemStatistics();
      setSystemStats(stats);
      
      // Load universities list
      // Note: In production, implement pagination
      const uniList = await web3.getAllUniversities();
      setUniversities(uniList);
    } catch (error: any) {
      console.error('Error loading dashboard data:', error);
      toast.error('Failed to load dashboard data');
    }
  };

  const handleRegisterUniversity = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.address || !formData.name || !formData.registrationNumber) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const web3 = Web3Service.getInstance();
      
      toast.loading('Registering university...');
      
      await web3.registerUniversity(
        formData.address,
        formData.name,
        formData.nameNepali,
        formData.logoUrl || '',
        formData.registrationNumber,
        formData.location
      );
      
      toast.dismiss();
      toast.success('University registered successfully!');
      
      // Reset form and reload data
      setFormData({
        address: '',
        name: '',
        nameNepali: '',
        location: '',
        registrationNumber: '',
        logoUrl: ''
      });
      setShowRegistrationForm(false);
      await loadDashboardData();
    } catch (error: any) {
      toast.dismiss();
      console.error('Error registering university:', error);
      toast.error(error.message || 'Failed to register university');
    }
  };

  if (loading) {
    return <LoadingState message="Loading admin dashboard..." />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass p-8 rounded-2xl text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-white/70">
            You do not have administrator privileges to access this dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                MoEST Admin Dashboard
              </h1>
              <p className="text-white/70">
                NepalChain Credentials - System Administration
              </p>
            </div>
            <Shield className="w-16 h-16 text-primary-400" />
          </motion.div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <Award className="w-10 h-10 text-blue-400" />
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <p className="text-white/70 text-sm mb-1">Total Credentials</p>
            <p className="text-3xl font-bold text-white">
              {systemStats?.totalCredentials.toLocaleString() || '0'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <Building2 className="w-10 h-10 text-purple-400" />
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <p className="text-white/70 text-sm mb-1">Registered Universities</p>
            <p className="text-3xl font-bold text-white">
              {universities.length}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-10 h-10 text-green-400" />
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
            <p className="text-white/70 text-sm mb-1">Total Verifications</p>
            <p className="text-3xl font-bold text-white">
              {systemStats?.totalVerifications.toLocaleString() || '0'}
            </p>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="glass p-2 rounded-xl mb-6 flex gap-2">
          <button
            onClick={() => setSelectedTab('overview')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              selectedTab === 'overview'
                ? 'bg-primary-500 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setSelectedTab('universities')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              selectedTab === 'universities'
                ? 'bg-primary-500 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            Universities
          </button>
          <button
            onClick={() => setSelectedTab('analytics')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              selectedTab === 'analytics'
                ? 'bg-primary-500 text-white'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            Analytics
          </button>
        </div>

        {/* Tab Content */}
        {selectedTab === 'universities' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Registered Universities</h2>
              <button
                onClick={() => setShowRegistrationForm(!showRegistrationForm)}
                className="glass px-6 py-3 rounded-full font-semibold text-white hover:bg-white/20 transition-all"
              >
                + Register University
              </button>
            </div>

            {/* Registration Form */}
            {showRegistrationForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="glass p-6 rounded-xl mb-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">Register New University</h3>
                <form onSubmit={handleRegisterUniversity} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Wallet Address *"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="glass-dark px-4 py-3 rounded-lg text-white placeholder-white/50"
                      required
                    />
                    <input
                      type="text"
                      placeholder="University Name (English) *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="glass-dark px-4 py-3 rounded-lg text-white placeholder-white/50"
                      required
                    />
                    <input
                      type="text"
                      placeholder="विश्वविद्यालयको नाम (Nepali)"
                      value={formData.nameNepali}
                      onChange={(e) => setFormData({ ...formData, nameNepali: e.target.value })}
                      className="glass-dark px-4 py-3 rounded-lg text-white placeholder-white/50"
                    />
                    <input
                      type="text"
                      placeholder="UGC Registration Number *"
                      value={formData.registrationNumber}
                      onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                      className="glass-dark px-4 py-3 rounded-lg text-white placeholder-white/50"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Location (e.g., Kathmandu)"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="glass-dark px-4 py-3 rounded-lg text-white placeholder-white/50"
                    />
                    <input
                      type="text"
                      placeholder="Logo URL"
                      value={formData.logoUrl}
                      onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                      className="glass-dark px-4 py-3 rounded-lg text-white placeholder-white/50"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="submit"
                      className="bg-primary-500 hover:bg-primary-600 px-6 py-3 rounded-lg font-semibold text-white transition-all"
                    >
                      Register University
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRegistrationForm(false)}
                      className="glass px-6 py-3 rounded-lg font-semibold text-white hover:bg-white/20 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Universities List */}
            <div className="space-y-4">
              {universities.map((uni, index) => (
                <motion.div
                  key={uni.address}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass p-6 rounded-xl"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{uni.name}</h3>
                        {uni.nameNepali && (
                          <p className="text-white/70 mb-2">{uni.nameNepali}</p>
                        )}
                        <div className="flex flex-wrap gap-4 text-sm text-white/60">
                          <span>📍 {uni.location}</span>
                          <span>📜 Reg: {uni.registrationNumber}</span>
                          <span>🎓 Credentials: {uni.totalCredentials}</span>
                        </div>
                        <p className="text-xs text-white/40 mt-2 font-mono">{uni.address}</p>
                      </div>
                    </div>
                    {uni.isVerified ? (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-400" />
                    )}
                  </div>
                </motion.div>
              ))}

              {universities.length === 0 && (
                <div className="glass p-12 rounded-xl text-center">
                  <Building2 className="w-16 h-16 text-white/30 mx-auto mb-4" />
                  <p className="text-white/60">No universities registered yet</p>
                </div>
              )}
            </div>
          </div>
        )}

        {selectedTab === 'overview' && (
          <div className="glass p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-white mb-6">System Overview</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Recent Activity</h3>
                <p className="text-white/60">Activity tracking coming soon...</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button className="glass-dark p-4 rounded-lg text-left hover:bg-white/10 transition-all">
                    <Users className="w-8 h-8 text-blue-400 mb-2" />
                    <p className="text-white font-semibold">Manage Universities</p>
                    <p className="text-sm text-white/60">Add or update institutions</p>
                  </button>
                  <button className="glass-dark p-4 rounded-lg text-left hover:bg-white/10 transition-all">
                    <BarChart3 className="w-8 h-8 text-purple-400 mb-2" />
                    <p className="text-white font-semibold">View Reports</p>
                    <p className="text-sm text-white/60">System analytics</p>
                  </button>
                  <button className="glass-dark p-4 rounded-lg text-left hover:bg-white/10 transition-all">
                    <Settings className="w-8 h-8 text-green-400 mb-2" />
                    <p className="text-white font-semibold">System Settings</p>
                    <p className="text-sm text-white/60">Configure platform</p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'analytics' && (
          <div className="glass p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-white mb-6">System Analytics</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Issuance Trends</h3>
                <div className="h-64 flex items-center justify-center glass-dark rounded-lg">
                  <p className="text-white/60">Chart visualization coming soon...</p>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">University Performance</h3>
                <div className="h-64 flex items-center justify-center glass-dark rounded-lg">
                  <p className="text-white/60">Performance metrics coming soon...</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
