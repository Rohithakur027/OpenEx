"use client";
import { useState } from "react";
import { createOrder } from "../utils/httpClient";

export function SwapUI({ market }: {market: string}) {
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [activeTab, setActiveTab] = useState('buy');
    const [type, setType] = useState('limit');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [postOnly, setPostOnly] = useState(false);
    const [ioc, setIoc] = useState(false);

    // For now, using a hardcoded userId. In production, get from auth context
    const userId = "1";

    // Mock user balances - in real app, fetch from API
    const userBalances = {
        INR: 100000,
        BTC: 0.5,
        ETH: 2.1,
        USDT: 1000
    };

    const handleSubmit = async () => {
        if (!quantity) {
            setError("Please enter quantity");
            return;
        }

        if (type === 'limit' && !price) {
            setError("Price is required for limit orders");
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            // For market orders, price might not be needed (depends on Engine implementation)
            const orderPrice = type === 'market' ? '0' : price;

            const result = await createOrder(
                market,
                orderPrice,
                quantity,
                activeTab as "buy" | "sell",
                userId
            );

            console.log("Order placed:", result);

            // Show success message
            setSuccess(`${activeTab.toUpperCase()} order placed successfully!`);

            // Clear form on success
            setPrice('');
            setQuantity('');

            // Clear success message after 3 seconds
            setTimeout(() => setSuccess(null), 3000);

        } catch (err: any) {
            console.error("Order error:", err);
            setError(err.response?.data?.message || err.message || "Failed to place order");
        } finally {
            setLoading(false);
        }
    };

    const calculateTotal = () => {
        if (price && quantity) {
            return (parseFloat(price) * parseFloat(quantity)).toFixed(2);
        }
        return "0.00";
    };

    const handlePercentageClick = (percentage: number) => {
        if (type === 'market') {
            setError("Percentage selection not available for market orders");
            return;
        }

        const priceValue = parseFloat(price || "0");
        if (!priceValue) {
            setError("Please enter a price first");
            return;
        }

        // For buy orders, use INR balance; for sell orders, use crypto balance
        const baseCurrency = market.split('_')[1]; // e.g., "INR" from "TATA_INR"
        const availableBalance = userBalances[baseCurrency as keyof typeof userBalances] || 0;

        const maxQuantity = activeTab === 'buy'
            ? (availableBalance * percentage / 100) / priceValue
            : availableBalance * percentage / 100;

        setQuantity(maxQuantity.toFixed(6));
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            {/* Trading Panel */}
            <div className="bg-baseBackgroundL1 rounded-xl border border-slate-800/50 shadow-2xl overflow-hidden">

                {/* Header with Buy/Sell Tabs */}
                <div className="flex">
                    <button
                        onClick={() => setActiveTab('buy')}
                        className={`flex-1 py-3 px-4 text-center font-semibold transition-all duration-200 text-sm ${
                            activeTab === 'buy'
                                ? 'bg-gradient-to-r from-green-500/20 to-green-600/20 text-green-400 border-b-2 border-green-500'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                        }`}
                    >
                        <div className="flex items-center justify-center space-x-1">
                            <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'buy' ? 'bg-green-500' : 'bg-slate-600'}`}></div>
                            <span>Buy</span>
                        </div>
                    </button>
                    <button
                        onClick={() => setActiveTab('sell')}
                        className={`flex-1 py-3 px-4 text-center font-semibold transition-all duration-200 text-sm ${
                            activeTab === 'sell'
                                ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-400 border-b-2 border-red-500'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                        }`}
                    >
                        <div className="flex items-center justify-center space-x-1">
                            <div className={`w-1.5 h-1.5 rounded-full ${activeTab === 'sell' ? 'bg-red-500' : 'bg-slate-600'}`}></div>
                            <span>Sell</span>
                        </div>
                    </button>
                </div>

                {/* Order Type Selector */}
                <div className="px-4 py-3 border-b border-slate-800/50">
                    <div className="flex bg-slate-800/50 rounded-lg p-0.5">
                        <button
                            onClick={() => setType('limit')}
                            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all duration-200 ${
                                type === 'limit'
                                    ? 'bg-accentBlue text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Limit
                        </button>
                        <button
                            onClick={() => setType('market')}
                            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all duration-200 ${
                                type === 'market'
                                    ? 'bg-accentBlue text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Market
                        </button>
                    </div>
                </div>

                {/* Main Form */}
                <div className="p-4 space-y-4">

                    {/* Status Messages */}
                    {error && (
                        <div className="flex items-start space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <div className="w-4 h-4 text-red-500 mt-0.5">⚠️</div>
                            <p className="text-red-400 text-xs">{error}</p>
                        </div>
                    )}

                    {success && (
                        <div className="flex items-start space-x-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                            <div className="w-4 h-4 text-green-500 mt-0.5">✅</div>
                            <p className="text-green-400 text-xs">{success}</p>
                        </div>
                    )}

                   

                    {/* Price Input - Only for Limit Orders */}
                    {type === 'limit' && (
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-300 flex items-center">
                                Price
                                <span className="ml-2 text-xs text-slate-500">(₹ per unit)</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="number"
                                    step="0.01"
                                    placeholder="0.00"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="w-full h-8 bg-slate-800/50 border border-slate-600 rounded-lg px-3 pr-8 text-white placeholder-slate-500 focus:border-accentBlue focus:ring-2 focus:ring-accentBlue/20 transition-all duration-200 text-right text-sm font-medium [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-xs">
                                    ₹
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quantity Input */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-300">
                            Quantity
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                step="0.000001"
                                placeholder="0.000000"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                className="w-full h-8 bg-slate-800/50 border border-slate-600 rounded-lg px-3 text-white placeholder-slate-500 focus:border-accentBlue focus:ring-2 focus:ring-accentBlue/20 transition-all duration-200 text-right text-sm font-medium [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
                            />
                        </div>

                        {/* Total Value Display */}
                        {price && quantity && (
                            <div className="flex justify-between items-center mt-1 p-2 bg-slate-800/30 rounded-lg">
                                <span className="text-xs text-slate-400">Total:</span>
                                <span className="text-sm font-semibold text-white">
                                    ₹{calculateTotal()}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Percentage Buttons */}
                    {type === 'limit' && (
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-300">Quick Select</label>
                            <div className="grid grid-cols-4 gap-1">
                                {[25, 50, 75, 100].map((percentage) => (
                                    <button
                                        key={percentage}
                                        onClick={() => handlePercentageClick(percentage)}
                                        className="py-1.5 px-2 bg-slate-800/50 hover:bg-accentBlue/20 border border-slate-600 hover:border-accentBlue rounded text-xs font-medium text-slate-300 hover:text-accentBlue transition-all duration-200"
                                    >
                                        {percentage === 100 ? 'Max' : `${percentage}%`}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Advanced Options */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-300">Order Options</label>
                        <div className="space-y-1">
                            <label className="flex items-center space-x-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={postOnly}
                                    onChange={(e) => setPostOnly(e.target.checked)}
                                    className="w-3 h-3 text-accentBlue bg-slate-800 border-slate-600 rounded focus:ring-accentBlue focus:ring-2"
                                />
                                <div>
                                    <span className="text-xs text-slate-300 group-hover:text-white">Post Only</span>
                                    <p className="text-xs text-slate-500">Only add to order book</p>
                                </div>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={ioc}
                                    onChange={(e) => setIoc(e.target.checked)}
                                    className="w-3 h-3 text-accentBlue bg-slate-800 border-slate-600 rounded focus:ring-accentBlue focus:ring-2"
                                />
                                <div>
                                    <span className="text-xs text-slate-300 group-hover:text-white">IOC</span>
                                    <p className="text-xs text-slate-500">Execute immediately or cancel</p>
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !quantity || (type === 'limit' && !price)}
                        className={`w-full h-10 rounded-lg font-bold text-sm transition-all duration-200 transform ${
                            activeTab === 'buy'
                                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/25'
                                : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/25'
                        } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none active:scale-95`}
                    >
                        {loading ? (
                            <div className="flex items-center justify-center space-x-1">
                                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>Placing...</span>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center space-x-1">
                                <span>{activeTab === 'buy' ? '🛒' : '📈'}</span>
                                <span>{activeTab === 'buy' ? 'Buy' : 'Sell'}</span>
                            </div>
                        )}
                    </button>

                    {/* Market Info */}
                    <div className="text-center pt-2 border-t border-slate-800/50">
                        <p className="text-xs text-slate-500">
                            {market.replace('_', '/')} • Demo
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
