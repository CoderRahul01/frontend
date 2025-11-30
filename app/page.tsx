"use client";

import { OnboardButton } from "@/components/OnboardButton";
import { Zap, Shield, Globe, CreditCard } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white dark:bg-black selection:bg-blue-100 dark:selection:bg-blue-900">
      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
          <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">AvaOnboard</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
          <a href="#features" className="hover:text-gray-900 dark:hover:text-white transition-colors">Features</a>
          <a href="#demo" className="hover:text-gray-900 dark:hover:text-white transition-colors">Demo</a>
          <a href="https://github.com/rahulpandey187/AvaOnboard" target="_blank" className="hover:text-gray-900 dark:hover:text-white transition-colors">GitHub</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative w-full flex flex-col items-center justify-center pt-20 pb-32 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-red-50 to-transparent dark:from-red-950/20 rounded-full blur-3xl -z-10 opacity-60" />

        <div className="text-center max-w-4xl mx-auto space-y-8 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-zinc-900 text-sm font-medium text-gray-600 dark:text-gray-300 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Live on Avalanche Fuji Testnet
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Web3 Without <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-600">Wallets & Friction</span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Onboard users to Avalanche with just their email. No seed phrases, no gas fees, no network switching. Just pure application utility.
          </p>

          <div className="pt-8 animate-in fade-in zoom-in duration-700 delay-300" id="demo">
            <OnboardButton />
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-gray-100 dark:border-zinc-900" id="features">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<Shield className="w-6 h-6 text-blue-500" />}
            title="Social Login"
            description="Login with Google, Apple, or Email. Powered by Web3Auth MPC technology."
          />
          <FeatureCard
            icon={<CreditCard className="w-6 h-6 text-purple-500" />}
            title="Smart Accounts"
            description="Auto-deployed ERC-4337 smart wallets for every user. No private key management."
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6 text-yellow-500" />}
            title="Gasless"
            description="Transactions are sponsored by our Paymaster. Users never need to buy AVAX first."
          />
          <FeatureCard
            icon={<Globe className="w-6 h-6 text-green-500" />}
            title="Cross-Subnet"
            description="Seamless session continuity across Avalanche Subnets via AWM."
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-gray-100 dark:border-zinc-900 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2025 AvaOnboard. Built for Avalanche.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Documentation</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-800 hover:border-gray-200 dark:hover:border-zinc-700 transition-colors">
      <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center shadow-sm mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
