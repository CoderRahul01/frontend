import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { Web3Auth } from "@web3auth/modal";
import { CHAIN_NAMESPACES } from "@web3auth/base";

// Client ID from Web3Auth Dashboard (Placeholder)
const clientId = "BPi5PB_UiIZ-cPz1GtV5i1I2iOSOHuimiXQhiM_QYExHyQw5myadaU4SaK39h_52WMOSLPtG+xvpqedqW1rqCj0";

const chainConfig = {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0xa869", // Avalanche Fuji Testnet
    rpcTarget: "https://api.avax-test.network/ext/bc/C/rpc",
    displayName: "Avalanche Fuji Testnet",
    blockExplorer: "https://testnet.snowtrace.io",
    ticker: "AVAX",
    tickerName: "Avalanche",
};

export const useSmartAccount = () => {
    const [web3auth, setWeb3auth] = useState<Web3Auth | null>(null);
    const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
    const [loggedIn, setLoggedIn] = useState(false);
    const [smartAccountAddress, setSmartAccountAddress] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const init = async () => {
            try {
                const web3auth = new Web3Auth({
                    clientId,
                    chainConfig,
                    web3AuthNetwork: "sapphire_devnet",
                });

                setWeb3auth(web3auth);
                await web3auth.initModal();

                if (web3auth.connected) {
                    setLoggedIn(true);
                    if (web3auth.provider) {
                        const ethersProvider = new ethers.BrowserProvider(web3auth.provider);
                        setProvider(ethersProvider);
                    }
                }
            } catch (error) {
                console.error(error);
            }
        };

        init();
    }, []);

    const login = async () => {
        if (!web3auth) {
            console.log("web3auth not initialized yet");
            return;
        }
        try {
            const web3authProvider = await web3auth.connect();
            setLoggedIn(true);
            if (web3authProvider) {
                const ethersProvider = new ethers.BrowserProvider(web3authProvider);
                setProvider(ethersProvider);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const logout = async () => {
        if (!web3auth) {
            console.log("web3auth not initialized yet");
            return;
        }
        await web3auth.logout();
        setProvider(null);
        setLoggedIn(false);
        setSmartAccountAddress(null);
    };

    const createSmartAccount = async () => {
        // TODO: Call backend to deploy smart account
        setLoading(true);
        setTimeout(() => {
            setSmartAccountAddress("0x1234567890123456789012345678901234567890"); // Mock
            setLoading(false);
        }, 1000);
    };

    return {
        provider,
        loggedIn,
        login,
        logout,
        smartAccountAddress,
        createSmartAccount,
        loading
    };
};
