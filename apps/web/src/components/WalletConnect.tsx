'use client';

import React from 'react';
import { useWeb3Store } from '../hooks/useWeb3';
import { Wallet, LogOut, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function WalletConnect() {
  const { account, isConnected, isConnecting, connect, disconnect, error } = useWeb3Store();

  const handleConnect = async () => {
    try {
      await connect();
      toast.success('Wallet connected successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to connect wallet');
    }
  };

  const handleDisconnect = async () => {
    await disconnect();
    toast.success('Wallet disconnected');
  };

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  if (isConnected && account) {
    return (
      <div className="flex items-center gap-3">
        <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-white">
            {formatAddress(account)}
          </span>
        </div>
        <button
          onClick={handleDisconnect}
          className="glass rounded-full p-2 hover:bg-white/20 transition-all duration-300"
          title="Disconnect Wallet"
        >
          <LogOut className="w-5 h-5 text-white" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        onClick={handleConnect}
        disabled={isConnecting}
        className="glass rounded-full px-6 py-3 flex items-center gap-2 hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Wallet className="w-5 h-5 text-white" />
        <span className="text-white font-medium">
          {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </span>
      </button>
      
      {error && (
        <div className="glass-dark rounded-lg px-4 py-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400" />
          <span className="text-sm text-red-400">{error}</span>
        </div>
      )}
    </div>
  );
}
