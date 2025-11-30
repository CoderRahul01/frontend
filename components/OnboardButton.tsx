import React from 'react';
import { useSmartAccount } from '@/hooks/useSmartAccount';
import { cn } from '@/lib/utils';
import { Loader2, Wallet, LogOut, ArrowRight } from 'lucide-react';

export const OnboardButton = () => {
    const { login, logout, loggedIn, smartAccountAddress, createSmartAccount, loading } = useSmartAccount();

    if (loggedIn) {
        return (
            <div className="flex flex-col items-center gap-6 w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-full p-6 bg-white/50 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm dark:bg-zinc-900/50 dark:border-zinc-800">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-green-100 text-green-600 rounded-full dark:bg-green-900/30 dark:text-green-400">
                                <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
                            </div>
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Connected</span>
                        </div>
                        <button
                            onClick={logout}
                            className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors flex items-center gap-1"
                        >
                            <LogOut className="w-3 h-3" />
                            Disconnect
                        </button>
                    </div>

                    {smartAccountAddress ? (
                        <div className="space-y-3">
                            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Smart Account</div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-100 dark:border-zinc-800">
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/20 dark:text-blue-400">
                                    <Wallet className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-mono text-gray-600 dark:text-gray-300 truncate">
                                        {smartAccountAddress}
                                    </p>
                                </div>
                            </div>
                            <div className="pt-2">
                                <button className="w-full py-2.5 px-4 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 dark:bg-white dark:text-black dark:hover:bg-gray-100">
                                    Simulate Gasless Transaction
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-4">
                            <button
                                onClick={createSmartAccount}
                                disabled={loading}
                                className={cn(
                                    "w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2",
                                    loading && "opacity-70 cursor-not-allowed hover:transform-none"
                                )}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Deploying Smart Account...
                                    </>
                                ) : (
                                    <>
                                        Create Smart Account
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                            <p className="mt-3 text-xs text-gray-500 max-w-[280px] mx-auto">
                                This will deploy a counter-factual smart contract wallet for you. No gas required.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <button
            onClick={login}
            className="group relative px-8 py-4 bg-gray-900 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl hover:bg-gray-800 transition-all transform hover:-translate-y-1 active:translate-y-0 overflow-hidden dark:bg-white dark:text-black dark:hover:bg-gray-100"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <span className="flex items-center gap-3">
                <img src="https://web3auth.io/images/w3a-L-Favicon-1.svg" alt="Web3Auth" className="w-6 h-6" />
                Sign in with Web3Auth
            </span>
        </button>
    );
};
