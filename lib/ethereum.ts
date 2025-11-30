import { ethers } from 'ethers';

export const getProvider = () => {
    if (typeof window !== 'undefined' && window.ethereum) {
        return new ethers.BrowserProvider(window.ethereum);
    }
    // Fallback to a read-only provider (e.g. QuickNode)
    // Using Avalanche Fuji Testnet public RPC for now
    const rpcUrl = process.env.NEXT_PUBLIC_AVAX_RPC_URL || 'https://api.avax-test.network/ext/bc/C/rpc';
    return new ethers.JsonRpcProvider(rpcUrl);
};
