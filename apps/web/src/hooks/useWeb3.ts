import { create } from 'zustand';
import Web3Service, { IWeb3Context } from '../lib/web3';

interface Web3State extends IWeb3Context {
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  switchNetwork: (chainId: number) => Promise<void>;
  isConnecting: boolean;
  error: string | null;
}

export const useWeb3Store = create<Web3State>((set) => ({
  provider: null,
  signer: null,
  contract: null,
  account: null,
  chainId: null,
  isConnected: false,
  isConnecting: false,
  error: null,

  connect: async () => {
    set({ isConnecting: true, error: null });
    try {
      const web3 = Web3Service.getInstance();
      const context = await web3.connectWallet();
      set({ ...context, isConnecting: false });
    } catch (error: any) {
      set({ error: error.message, isConnecting: false });
      throw error;
    }
  },

  disconnect: async () => {
    const web3 = Web3Service.getInstance();
    await web3.disconnect();
    set({
      provider: null,
      signer: null,
      contract: null,
      account: null,
      chainId: null,
      isConnected: false,
      error: null,
    });
  },

  switchNetwork: async (chainId: number) => {
    try {
      const web3 = Web3Service.getInstance();
      await web3.switchNetwork(chainId);
      const context = web3.getContext();
      set({ ...context });
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },
}));
