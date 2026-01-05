"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PrimaryButton, SuccessButton } from "../components/core/Button";

interface UserBalance {
  currency: string;
  available: number;
  locked: number;
  total: number;
}

interface UserTrade {
  id: string;
  market: string;
  side: string;
  price: number;
  quantity: number;
  fee: number;
  timestamp: Date;
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [balances, setBalances] = useState<UserBalance[]>([]);
  const [trades, setTrades] = useState<UserTrade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
      return;
    }

    if (status === "authenticated") {
      fetchUserData();
    }
  }, [status, router]);

  const fetchUserData = async () => {
    try {
      // Ensure user has demo funds
      await fetch("/api/user/ensure-demo-funds", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: session.user.id }),
      });

      // Fetch user balances
      const balancesResponse = await fetch("/api/user/balances");
      if (balancesResponse.ok) {
        const balancesData = await balancesResponse.json();
        setBalances(balancesData.balances || []);
      }

      // Fetch recent trades
      const tradesResponse = await fetch("/api/user/trades");
      if (tradesResponse.ok) {
        const tradesData = await tradesResponse.json();
        setTrades(tradesData.trades || []);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-baseBackground">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-accentBlue/20 border-t-accentBlue rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-r-accentBlue/40 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
          </div>
          <div className="text-slate-400 text-sm font-medium">Loading...</div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-baseBackgroundL1 text-white p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Profile</h1>
          <p className="text-slate-400 text-sm sm:text-base">
            Welcome back, {session.user?.name || session.user?.email}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex justify-center mb-6 lg:mb-8">
          <PrimaryButton onClick={() => router.push("/trade/TATA_INR")} className="text-base sm:text-lg px-8 py-4">
            Start Trading with Demo Money
          </PrimaryButton>
        </div>

        {/* Welcome Message for New Users */}
        {balances.length === 0 && trades.length === 0 && (
          <div className="bg-gradient-to-r from-accentBlue/10 to-greenPrimaryButtonBackground/10 rounded-lg p-6 border border-accentBlue/20 mb-8">
            <h2 className="text-xl font-semibold mb-2 text-accentBlue">Welcome to OpenEx! 🎉</h2>
            <p className="text-slate-300 mb-4">
              Welcome! You've received ₹1,00,000 in demo funds to practice trading safely. No real money involved!
            </p>
            <div className="flex gap-4">
              <SuccessButton onClick={() => router.push("/markets")}>
                Browse Markets
              </SuccessButton>
              <PrimaryButton onClick={() => router.push("/trade/TATA_INR")}>
                Start Trading
              </PrimaryButton>
            </div>
          </div>
        )}

        {/* Account Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mb-6 lg:mb-8">
          {/* User Info */}
          <div className="bg-baseBackgroundL2 rounded-lg p-6 border border-baseBorderLight">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Name:</span>
                <span>{session.user?.name || "Not set"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span>{session.user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Member since:</span>
                <span>{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account Status:</span>
                <span className="text-green-500">Active</span>
              </div>
            </div>
          </div>

          {/* Portfolio Summary */}
          <div className="bg-baseBackgroundL2 rounded-lg p-6 border border-baseBorderLight">
            <h2 className="text-xl font-semibold mb-4">Portfolio Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Total Balance:</span>
                <span className="text-green-500 font-semibold">
                  ₹{balances.reduce((sum, balance) => sum + balance.total, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Available Balance:</span>
                <span>
                  ₹{balances.reduce((sum, balance) => sum + balance.available, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Locked Balance:</span>
                <span>
                  ₹{balances.reduce((sum, balance) => sum + balance.locked, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Trades:</span>
                <span>{trades.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Balances */}
        <div className="bg-baseBackgroundL2 rounded-lg p-4 sm:p-6 border border-baseBorderLight mb-6 lg:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">Your Balances</h2>
          {balances.length === 0 ? (
            <p className="text-slate-400 text-sm sm:text-base">Loading your demo balances...</p>
          ) : (
            <>
              {/* Mobile Card View */}
              <div className="block sm:hidden space-y-3">
                {balances.map((balance) => (
                  <div key={balance.currency} className="bg-baseBackgroundL1 rounded-lg p-4 border border-baseBorderLight">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-white">{balance.currency}</span>
                      <span className="text-sm text-slate-400">Total: {balance.total.toFixed(4)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">Available:</span>
                        <div className="text-green-500 font-medium">{balance.available.toFixed(4)}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Locked:</span>
                        <div className="text-yellow-500 font-medium">{balance.locked.toFixed(4)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden sm:block overflow-x-auto mobile-scroll">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-baseBorderLight">
                      <th className="text-left py-3 px-2">Currency</th>
                      <th className="text-right py-3 px-2">Available</th>
                      <th className="text-right py-3 px-2">Locked</th>
                      <th className="text-right py-3 px-2">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {balances.map((balance) => (
                      <tr key={balance.currency} className="border-b border-baseBorderLight/50">
                        <td className="py-3 px-2 font-medium">{balance.currency}</td>
                        <td className="text-right py-3 px-2">{balance.available.toFixed(8)}</td>
                        <td className="text-right py-3 px-2">{balance.locked.toFixed(8)}</td>
                        <td className="text-right py-3 px-2 font-semibold">{balance.total.toFixed(8)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Recent Trades */}
        <div className="bg-baseBackgroundL2 rounded-lg p-4 sm:p-6 border border-baseBorderLight">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">Recent Trades</h2>
          {trades.length === 0 ? (
            <p className="text-slate-400 text-sm sm:text-base">No trades yet. Start trading to see your history here.</p>
          ) : (
            <>
              {/* Mobile Card View */}
              <div className="block sm:hidden space-y-3">
                {trades.slice(0, 10).map((trade) => (
                  <div key={trade.id} className="bg-baseBackgroundL1 rounded-lg p-4 border border-baseBorderLight">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-white">{trade.market}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        trade.side === 'buy'
                          ? 'bg-green-500/20 text-green-500'
                          : 'bg-red-500/20 text-red-500'
                      }`}>
                        {trade.side.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">Price:</span>
                        <div className="text-white font-medium">₹{trade.price.toLocaleString('en-IN')}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Quantity:</span>
                        <div className="text-white font-medium">{trade.quantity.toFixed(4)}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Fee:</span>
                        <div className="text-yellow-500 font-medium">₹{trade.fee.toFixed(2)}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Time:</span>
                        <div className="text-slate-400 text-xs">
                          {new Date(trade.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden sm:block overflow-x-auto mobile-scroll">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-baseBorderLight">
                      <th className="text-left py-3 px-2">Market</th>
                      <th className="text-left py-3 px-2">Side</th>
                      <th className="text-right py-3 px-2">Price</th>
                      <th className="text-right py-3 px-2">Quantity</th>
                      <th className="text-right py-3 px-2">Fee</th>
                      <th className="text-left py-3 px-2">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.slice(0, 10).map((trade) => (
                      <tr key={trade.id} className="border-b border-baseBorderLight/50">
                        <td className="py-3 px-2 font-medium">{trade.market}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            trade.side === 'buy'
                              ? 'bg-green-500/20 text-green-500'
                              : 'bg-red-500/20 text-red-500'
                          }`}>
                            {trade.side.toUpperCase()}
                          </span>
                        </td>
                        <td className="text-right py-3 px-2">₹{trade.price.toLocaleString('en-IN')}</td>
                        <td className="text-right py-3 px-2">{trade.quantity.toFixed(8)}</td>
                        <td className="text-right py-3 px-2">₹{trade.fee.toFixed(2)}</td>
                        <td className="py-3 px-2 text-slate-400 text-sm">
                          {new Date(trade.timestamp).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
