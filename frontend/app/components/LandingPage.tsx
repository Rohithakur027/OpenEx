"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoginModal } from "./LoginModal";
import { PrimaryButton, SuccessButton } from "./core/Button";

export const LandingPage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen w-full relative overflow-hidden">
     
      <div className="absolute inset-0 bg-gradient-to-br from-baseBackgroundL1 via-baseBackgroundL1 to-baseBackgroundL2"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accentBlue/5 to-transparent"></div>

      
      <div className="absolute top-20 left-10 w-72 h-72 bg-accentBlue/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-greenPrimaryButtonBackground/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20">
          <div className="max-w-7xl w-full">
            <div className="text-center mb-16">
              <div className="inline-block mb-6">
                <div className="bg-gradient-to-r from-accentBlue to-greenPrimaryButtonBackground bg-clip-text text-transparent">
                  <span className="text-6xl md:text-7xl font-black tracking-tight">
                    CRYPTO
                  </span>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white -mt-4">
                  EXCHANGE
                </div>
              </div>

              <h1 className="text-2xl md:text-3xl font-light text-slate-300 mb-6 max-w-3xl mx-auto leading-relaxed">
                The Most Trusted Cryptocurrency Trading Platform
              </h1>

              <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
                Experience lightning-fast trading with bank-grade security, advanced tools, and competitive fees. Join millions of traders worldwide.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
                <SuccessButton onClick={() => setShowLogin(true)} className="text-lg px-8 py-4">
                  Start Trading Free
                </SuccessButton>
                <PrimaryButton onClick={() => router.push("/markets")} className="text-lg px-8 py-4">
                  View Markets
                </PrimaryButton>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                <StatCard number="2.5M+" label="Active Traders" />
                <StatCard number="$500B+" label="Trading Volume" />
                <StatCard number="500+" label="Crypto Pairs" />
                <StatCard number="99.9%" label="Uptime" />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Why Choose Our Platform
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                Built for traders by traders, our exchange offers everything you need for successful cryptocurrency trading
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                title="Lightning Fast"
                description="Sub-millisecond order execution with our advanced matching engine"
                icon="⚡"
                gradient="from-yellow-400 to-orange-500"
              />
              <FeatureCard
                title="Bank-Level Security"
                description="Multi-signature wallets, cold storage, and advanced encryption"
                icon="🔒"
                gradient="from-green-400 to-greenPrimaryButtonBackground"
              />
              <FeatureCard
                title="24/7 Global Support"
                description="Expert support team available around the clock in multiple languages"
                icon="💬"
                gradient="from-blue-400 to-accentBlue"
              />
            </div>
          </div>
        </div>

        {/* Advanced Features Section */}
        <div className="py-20 px-4 bg-gradient-to-r from-baseBackgroundL2/50 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Advanced Trading Tools
                </h3>
                <p className="text-lg text-slate-400 mb-8">
                  Professional-grade tools designed for serious traders. From advanced charting to algorithmic trading capabilities.
                </p>

                <div className="space-y-6">
                  <FeatureItem
                    title="Professional Charts"
                    description="Interactive charts with 100+ indicators and drawing tools"
                    icon="📊"
                  />
                  <FeatureItem
                    title="API Trading"
                    description="Build automated trading strategies with our REST and WebSocket APIs"
                    icon="🤖"
                  />
                  <FeatureItem
                    title="Portfolio Analytics"
                    description="Comprehensive portfolio tracking and performance analytics"
                    icon="📈"
                  />
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-baseBackgroundL1 to-baseBackgroundL2 rounded-2xl p-8 border border-baseBorderLight shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-sm text-slate-400">Trading Dashboard</div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-baseBackgroundL2 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-accentBlue rounded-full flex items-center justify-center text-white font-bold">B</div>
                        <div>
                          <div className="font-semibold text-white">BTC/USDT</div>
                          <div className="text-sm text-slate-400">Bitcoin</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-500">$43,250.00</div>
                        <div className="text-sm text-green-400">+2.34%</div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-baseBackgroundL2 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-greenPrimaryButtonBackground rounded-full flex items-center justify-center text-white font-bold">E</div>
                        <div>
                          <div className="font-semibold text-white">ETH/USDT</div>
                          <div className="text-sm text-slate-400">Ethereum</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-500">$2,850.00</div>
                        <div className="text-sm text-red-400">-1.12%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Trading?
            </h2>
            <p className="text-xl text-slate-400 mb-8">
              Join over 2.5 million traders who trust our platform with their investments
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <SuccessButton onClick={() => setShowLogin(true)} className="text-lg px-12 py-4">
                Create Free Account
              </SuccessButton>
              <button
                onClick={() => router.push("/markets")}
                className="text-accentBlue hover:text-white transition-colors text-lg font-semibold px-12 py-4 border border-accentBlue rounded-lg hover:bg-accentBlue/10"
              >
                View Live Markets
              </button>
            </div>
          </div>
        </div>
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
};

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accentBlue to-greenPrimaryButtonBackground bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <div className="text-slate-400 text-sm md:text-base">{label}</div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
  icon,
  gradient,
}: {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}) {
  return (
    <div className="group bg-baseBackgroundL1 rounded-xl p-8 border border-baseBorderLight hover:border-accentBlue/50 transition-all duration-300 hover:shadow-lg hover:shadow-accentBlue/10 hover:-translate-y-1">
      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${gradient} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

function FeatureItem({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-baseBackgroundL2/50 transition-colors">
      <div className="text-2xl mt-1">{icon}</div>
      <div>
        <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
        <p className="text-slate-400">{description}</p>
      </div>
    </div>
  );
}

