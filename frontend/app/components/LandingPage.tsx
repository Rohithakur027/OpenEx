"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginModal } from "./LoginModal";
import { PrimaryButton, SuccessButton } from "./core/Button";

export const LandingPage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen w-full relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-baseBackgroundL1 via-baseBackgroundL1 to-baseBackgroundL2"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accentBlue/5 to-transparent"></div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accentBlue/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Geometric Shapes - Hidden on mobile for performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
        <div className="absolute top-1/4 left-1/4 w-16 h-16 border border-accentBlue/20 rotate-45 animate-bounce"
             style={{ animationDelay: '0s', animationDuration: '6s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-12 h-12 bg-greenPrimaryButtonBackground/10 rounded-full animate-pulse"
             style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-8 h-8 bg-yellow-400/20 rotate-12 animate-spin"
             style={{ animationDelay: '2s', animationDuration: '8s' }}></div>
        <div className="absolute bottom-1/4 left-3/4 w-20 h-20 border border-purple-400/20 rounded-lg animate-bounce"
             style={{ animationDelay: '3s', animationDuration: '5s' }}></div>
      </div>

      {/* Floating Crypto Icons - Smaller on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 left-4 sm:top-20 sm:left-10 text-4xl sm:text-6xl animate-bounce opacity-10" style={{ animationDelay: '0.5s' }}>₿</div>
        <div className="absolute top-32 right-8 sm:top-40 sm:right-20 text-3xl sm:text-5xl animate-pulse opacity-10" style={{ animationDelay: '1.5s' }}>Ξ</div>
        <div className="absolute bottom-32 left-8 sm:bottom-40 sm:left-20 text-2xl sm:text-4xl animate-bounce opacity-10" style={{ animationDelay: '2.5s' }}>◎</div>
        <div className="absolute bottom-48 right-4 sm:bottom-60 sm:right-10 text-3xl sm:text-5xl animate-pulse opacity-10" style={{ animationDelay: '3.5s' }}>♦</div>
      </div>

      {/* Enhanced Background Blobs - Responsive sizing */}
      <div className="absolute top-16 left-4 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-accentBlue/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-16 right-4 sm:bottom-20 sm:right-10 w-64 h-64 sm:w-96 sm:h-96 bg-greenPrimaryButtonBackground/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen px-4 py-16 sm:py-20 gap-8 lg:gap-12">
          <div className="flex-1 max-w-4xl w-full">
            <div className="text-center lg:text-left">
              <div className="inline-block mb-4 sm:mb-6">
                <div className="bg-gradient-to-r from-accentBlue to-greenPrimaryButtonBackground bg-clip-text text-transparent">
                  <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight">
                    CRYPTO
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white -mt-2 sm:-mt-4">
                  EXCHANGE
                </div>
              </div>

              <h1 className="text-xl sm:text-2xl md:text-3xl font-light text-slate-300 mb-4 sm:mb-6 max-w-3xl mx-auto lg:mx-0 leading-relaxed px-2">
                The Most Trusted Cryptocurrency Trading Platform
              </h1>

              <p className="text-base sm:text-lg text-slate-400 mb-8 sm:mb-12 max-w-2xl mx-auto lg:mx-0 px-2">
                Experience lightning-fast trading with bank-grade security, advanced tools, and competitive fees. Join millions of traders worldwide.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 mb-12 sm:mb-16 px-4">
                <SuccessButton onClick={() => setShowLogin(true)} className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto">
                  Start Trading Free
                </SuccessButton>
                <PrimaryButton onClick={() => router.push("/markets")} className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto">
                  View Markets
                </PrimaryButton>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto lg:mx-0 px-2">
                <StatCard number="2.5M+" label="Active Traders" />
                <StatCard number="$500B+" label="Trading Volume" />
                <StatCard number="500+" label="Crypto Pairs" />
                <StatCard number="99.9%" label="Uptime" />
              </div>
            </div>
          </div>

          {/* Hero Trading Chart Graphic */}
          <div className="flex-1 max-w-2xl w-full relative px-4 lg:px-0">
            <div className="relative bg-gradient-to-br from-baseBackgroundL1 to-baseBackgroundL2 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-baseBorderLight shadow-2xl overflow-hidden">
              {/* Chart Header */}
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="text-xs sm:text-sm text-slate-400">BTC/INR - Live Chart</div>
                </div>
                <div className="flex gap-1 sm:gap-2">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 bg-accentBlue/20 rounded"></div>
                  <div className="w-4 h-4 sm:w-6 sm:h-6 bg-greenPrimaryButtonBackground/20 rounded"></div>
                  <div className="w-4 h-4 sm:w-6 sm:h-6 bg-purple-500/20 rounded"></div>
                </div>
              </div>

              {/* Animated Chart */}
              <div className="relative h-48 sm:h-56 lg:h-64 bg-gradient-to-t from-baseBackgroundL2/50 to-transparent rounded-lg overflow-hidden">
                {/* Grid Lines */}
                <div className="absolute inset-0">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="absolute w-full h-px bg-baseBorderLight/20"
                         style={{ top: `${i * 20}%` }}></div>
                  ))}
                </div>

                {/* Animated Price Line */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Price Path */}
                  <path
                    d="M0,150 Q50,120 100,140 T200,80 Q250,60 300,90 T400,70"
                    stroke="rgb(59, 130, 246)"
                    strokeWidth="2"
                    fill="none"
                    className="animate-pulse"
                  />

                  {/* Gradient Fill */}
                  <path
                    d="M0,150 Q50,120 100,140 T200,80 Q250,60 300,90 T400,70 L400,200 L0,200 Z"
                    fill="url(#chartGradient)"
                    className="animate-pulse"
                  />

                  {/* Moving Dot */}
                  <circle
                    r="3"
                    fill="rgb(59, 130, 246)"
                    className="animate-ping"
                  >
                    <animateMotion
                      dur="4s"
                      repeatCount="indefinite"
                      path="M0,150 Q50,120 100,140 T200,80 Q250,60 300,90 T400,70"
                    />
                  </circle>
                </svg>

                {/* Price Labels */}
                <div className="absolute left-2 top-2 text-xs text-slate-400">₹43,25,000</div>
                <div className="absolute right-2 bottom-2 text-xs text-slate-400">₹42,80,000</div>
              </div>

              {/* Chart Footer */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-2 sm:gap-0 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-500 font-semibold">+2.34%</span>
                </div>
                <div className="text-slate-400">24h Volume: ₹2,800Cr</div>
              </div>
            </div>

            {/* Floating Elements Around Chart - Hidden on mobile */}
            <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-6 h-6 sm:w-8 sm:h-8 bg-accentBlue/20 rounded-full animate-bounce hidden sm:block"></div>
            <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-4 h-4 sm:w-6 sm:h-6 bg-greenPrimaryButtonBackground/20 rounded-full animate-pulse hidden sm:block"></div>
            <div className="absolute top-1/2 -left-6 sm:-left-8 text-xl sm:text-2xl animate-spin opacity-20 hidden sm:block">📈</div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-12 sm:py-16 lg:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6">
                Why Choose Our Platform
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-slate-400 max-w-3xl mx-auto px-4">
                Built for traders by traders, our exchange offers everything you need for successful cryptocurrency trading
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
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
        <div className="py-12 sm:py-16 lg:py-20 px-4 bg-gradient-to-r from-baseBackgroundL2/50 to-transparent relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5 hidden sm:block">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59,130,246,0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="max-w-7xl mx-auto relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
                  Advanced Trading Tools
                </h3>
                <p className="text-base sm:text-lg text-slate-400 mb-6 sm:mb-8">
                  Professional-grade tools designed for serious traders. From advanced charting to algorithmic trading capabilities.
                </p>

                <div className="space-y-4 sm:space-y-6">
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
                {/* Multiple Chart Views */}
                <div className="space-y-4">
                  {/* Main Trading Dashboard */}
                  <div className="bg-gradient-to-br from-baseBackgroundL1 to-baseBackgroundL2 rounded-2xl p-6 border border-baseBorderLight shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="text-sm text-slate-400">Live Trading Dashboard</div>
                    </div>

                    {/* Mini Charts Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <MiniChart symbol="BTC" price="$43,250" change="+2.34%" color="accentBlue" />
                      <MiniChart symbol="ETH" price="$2,850" change="-1.12%" color="greenPrimaryButtonBackground" />
                      <MiniChart symbol="SOL" price="$98.45" change="+5.67%" color="purple-500" />
                      <MiniChart symbol="ADA" price="$0.45" change="+1.23%" color="blue-500" />
                    </div>

                    {/* Order Book Preview */}
                    <div className="bg-baseBackgroundL2 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-2">Order Book</div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-red-400">43,240</span>
                          <span className="text-slate-400">0.5 BTC</span>
                          <div className="w-16 bg-red-500/20 rounded-full h-1">
                            <div className="bg-red-500 h-1 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                          </div>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-green-400">43,260</span>
                          <span className="text-slate-400">1.2 BTC</span>
                          <div className="w-16 bg-green-500/20 rounded-full h-1">
                            <div className="bg-green-500 h-1 rounded-full animate-pulse" style={{ width: '90%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Chart */}
                  <div className="bg-gradient-to-br from-baseBackgroundL1 to-baseBackgroundL2 rounded-2xl p-6 border border-baseBorderLight shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm font-semibold text-white">Portfolio Performance</div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-green-500">+12.5%</span>
                      </div>
                    </div>

                    {/* Performance Chart */}
                    <div className="h-20 relative">
                      <svg className="w-full h-full" viewBox="0 0 200 50">
                        <path
                          d="M0,40 Q25,30 50,35 T100,20 Q125,15 150,25 T200,15"
                          stroke="rgb(34, 197, 94)"
                          strokeWidth="2"
                          fill="none"
                          className="animate-pulse"
                        />
                        <path
                          d="M0,40 Q25,30 50,35 T100,20 Q125,15 150,25 T200,15 L200,50 L0,50 Z"
                          fill="rgba(34, 197, 94, 0.1)"
                          className="animate-pulse"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Floating Indicators */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-accentBlue/10 rounded-full animate-bounce flex items-center justify-center">
                  <div className="w-6 h-6 bg-accentBlue rounded-full animate-ping"></div>
                </div>
                <div className="absolute -bottom-4 -left-4 text-2xl animate-spin opacity-20">💹</div>
              </div>
            </div>
          </div>
        </div>

        {/* Market Visualization Section */}
        <div className="py-12 sm:py-16 lg:py-20 px-4 bg-gradient-to-b from-transparent to-baseBackgroundL2/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6">
                Live Market Data
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-slate-400 max-w-3xl mx-auto px-4">
                Real-time cryptocurrency prices and market movements from around the globe
              </p>
            </div>

            {/* Market Grid Visualization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
              <MarketCard symbol="BTC/INR" name="Bitcoin" price="₹43,25,000" change="+2.34%" volume="₹2,800Cr" trend="up" />
              <MarketCard symbol="ETH/INR" name="Ethereum" price="₹2,85,000" change="-1.12%" volume="₹1,200Cr" trend="down" />
              <MarketCard symbol="SOL/INR" name="Solana" price="₹9,845" change="+5.67%" volume="₹450Cr" trend="up" />
              <MarketCard symbol="ADA/INR" name="Cardano" price="₹45.50" change="+1.23%" volume="₹180Cr" trend="up" />
            </div>

           
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
          {/* Background Animation - Reduced on mobile for performance */}
          <div className="absolute inset-0">
            {[...Array(typeof window !== 'undefined' && window.innerWidth < 640 ? 8 : 15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-accentBlue/20 rounded-full animate-ping"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
              Ready to Start Trading?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-slate-400 mb-6 sm:mb-8">
              Join over 2.5 million traders who trust our platform with their investments
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button
                onClick={() => setShowLogin(true)}
                className="text-center font-semibold rounded-lg focus:ring-green-200 focus:none focus:outline-none hover:opacity-90 disabled:opacity-80 disabled:hover:opacity-80 disabled:cursor-not-allowed relative overflow-hidden text-base sm:text-lg px-8 sm:px-12 py-3 sm:py-4 min-h-[48px] sm:min-h-[56px] flex items-center justify-center bg-greenPrimaryButtonBackground text-white group w-full sm:w-auto"
              >
                <span className="relative z-10">Create Free Account</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-greenPrimaryButtonBackground opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
              <button
                onClick={() => router.push("/markets")}
                className="text-accentBlue hover:text-white transition-colors text-base sm:text-lg font-semibold px-8 sm:px-12 py-3 sm:py-4 border border-accentBlue rounded-lg hover:bg-accentBlue/10 relative overflow-hidden group w-full sm:w-auto"
              >
                <span className="relative z-10">View Live Markets</span>
                <div className="absolute inset-0 bg-accentBlue opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 sm:mt-12 flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 text-slate-400 px-4">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-xs sm:text-sm">Bank-Level Security</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-accentBlue/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accentBlue rounded-full animate-pulse"></div>
                </div>
                <span className="text-xs sm:text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500 rounded-full"></div>
                </div>
                <span className="text-xs sm:text-sm">Lightning Fast</span>
              </div>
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
    <div className="group bg-baseBackgroundL1 rounded-xl p-6 sm:p-8 border border-baseBorderLight hover:border-accentBlue/50 transition-all duration-300 hover:shadow-lg hover:shadow-accentBlue/10 hover:-translate-y-1">
      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${gradient} flex items-center justify-center text-2xl sm:text-3xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{title}</h3>
      <p className="text-sm sm:text-base text-slate-400 leading-relaxed">{description}</p>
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

function MiniChart({
  symbol,
  price,
  change,
  color
}: {
  symbol: string;
  price: string;
  change: string;
  color: string;
}) {
  const isPositive = change.startsWith('+');

  return (
    <div className="bg-baseBackgroundL2 rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 bg-${color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
            {symbol[0]}
          </div>
          <span className="text-xs font-semibold text-white">{symbol}</span>
        </div>
        <span className={`text-xs font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {change}
        </span>
      </div>
      <div className="text-sm font-bold text-white mb-1">{price}</div>
      <div className="h-8 relative">
        <svg className="w-full h-full" viewBox="0 0 50 20">
          <path
            d={isPositive
              ? "M0,15 Q8,12 15,10 T30,8 Q38,6 50,5"
              : "M0,5 Q8,8 15,10 T30,12 Q38,14 50,15"
            }
            stroke={isPositive ? "rgb(34, 197, 94)" : "rgb(239, 68, 68)"}
            strokeWidth="1.5"
            fill="none"
            className="animate-pulse"
          />
        </svg>
      </div>
    </div>
  );
}

function MarketCard({
  symbol,
  name,
  price,
  change,
  volume,
  trend
}: {
  symbol: string;
  name: string;
  price: string;
  change: string;
  volume: string;
  trend: 'up' | 'down';
}) {
  const isPositive = change.startsWith('+');

  return (
    <div className="bg-gradient-to-br from-baseBackgroundL1 to-baseBackgroundL2 rounded-xl p-6 border border-baseBorderLight hover:border-accentBlue/50 transition-all duration-300 hover:shadow-lg hover:shadow-accentBlue/10 hover:-translate-y-1 group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
            trend === 'up' ? 'bg-accentBlue' : 'bg-greenPrimaryButtonBackground'
          }`}>
            {symbol.split('/')[0][0]}
          </div>
          <div>
            <div className="font-semibold text-white">{symbol}</div>
            <div className="text-sm text-slate-400">{name}</div>
          </div>
        </div>
        <div className={`text-sm font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {change}
        </div>
      </div>

      <div className="text-2xl font-bold text-white mb-2">{price}</div>
      <div className="text-sm text-slate-400 mb-4">Vol: {volume}</div>

      {/* Mini Sparkline */}
      <div className="h-12 relative">
        <svg className="w-full h-full" viewBox="0 0 100 30">
          <path
            d={trend === 'up'
              ? "M0,25 Q15,20 30,15 T60,10 Q75,8 100,5"
              : "M0,5 Q15,10 30,15 T60,20 Q75,22 100,25"
            }
            stroke={isPositive ? "rgb(34, 197, 94)" : "rgb(239, 68, 68)"}
            strokeWidth="2"
            fill="none"
            className="group-hover:animate-pulse"
          />
        </svg>
      </div>

      {/* Trend Indicator */}
      <div className="flex items-center justify-center mt-2">
        <div className={`w-2 h-2 rounded-full animate-pulse ${
          isPositive ? 'bg-green-500' : 'bg-red-500'
        }`}></div>
      </div>
    </div>
  );
}

