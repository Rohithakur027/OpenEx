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
    const [postOnly, setPostOnly] = useState(false);
    const [ioc, setIoc] = useState(false);

    // For now, using a hardcoded userId. In production, get from auth context
    const userId = "1";

    const handleSubmit = async () => {
        if (!price || !quantity) {
            setError("Please enter both price and quantity");
            return;
        }

        if (type === 'limit' && !price) {
            setError("Price is required for limit orders");
            return;
        }

        setLoading(true);
        setError(null);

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
            
            // Clear form on success
            setPrice('');
            setQuantity('');
            
            // You could show a success message here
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
        // This would calculate based on available balance
        // For now, just a placeholder
        const availableBalance = 36.94; // This should come from user balance
        const calculatedQuantity = (availableBalance * percentage / 100 / parseFloat(price || "1")).toFixed(2);
        setQuantity(calculatedQuantity);
    };

    return <div>
        <div className="flex flex-col">
            <div className="flex flex-row h-[60px]">
                <BuyButton activeTab={activeTab} setActiveTab={setActiveTab} />
                <SellButton activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>
            <div className="flex flex-col gap-1">
                <div className="px-3">
                    <div className="flex flex-row flex-0 gap-5 undefined">
                        <LimitButton type={type} setType={setType} />
                        <MarketButton type={type} setType={setType} />                       
                    </div>
                </div>
                <div className="flex flex-col px-3">
                    {error && (
                        <div className="mb-2 p-2 bg-red-900/20 border border-red-500 rounded text-red-400 text-xs">
                            {error}
                        </div>
                    )}
                    <div className="flex flex-col flex-1 gap-3 text-baseTextHighEmphasis">
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between flex-row">
                                <p className="text-xs font-normal text-baseTextMedEmphasis">Available Balance</p>
                                <p className="font-medium text-xs text-baseTextHighEmphasis">36.94 USDC</p>
                            </div>
                        </div>
                        {type === 'limit' && (
                            <div className="flex flex-col gap-2">
                                <p className="text-xs font-normal text-baseTextMedEmphasis">
                                    Price
                                </p>
                                <div className="flex flex-col relative">
                                    <input 
                                        step="0.01" 
                                        placeholder="0" 
                                        className="h-12 rounded-lg border-2 border-solid border-baseBorderLight bg-[var(--background)] pr-12 text-right text-2xl leading-9 text-[$text] placeholder-baseTextMedEmphasis ring-0 transition focus:border-accentBlue focus:ring-0" 
                                        type="number" 
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                    />
                                    <div className="flex flex-row absolute right-1 top-1 p-2">
                                        <div className="relative">
                                            <img src="/usdc.webp" className="w-6 h-6" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-normal text-baseTextMedEmphasis">
                            Quantity
                        </p>
                        <div className="flex flex-col relative">
                            <input 
                                step="0.01" 
                                placeholder="0" 
                                className="h-12 rounded-lg border-2 border-solid border-baseBorderLight bg-[var(--background)] pr-12 text-right text-2xl leading-9 text-[$text] placeholder-baseTextMedEmphasis ring-0 transition focus:border-accentBlue focus:ring-0" 
                                type="number" 
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                            />
                            <div className="flex flex-row absolute right-1 top-1 p-2">
                                <div className="relative">
                                    <img src="/sol.webp" className="w-6 h-6" />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end flex-row">
                            <p className="font-medium pr-2 text-xs text-baseTextMedEmphasis">≈ {calculateTotal()} USDC</p>
                        </div>
                        <div className="flex justify-center flex-row mt-2 gap-3">
                            <div 
                                className="flex items-center justify-center flex-row rounded-full px-[16px] py-[6px] text-xs cursor-pointer bg-baseBackgroundL2 hover:bg-baseBackgroundL3"
                                onClick={() => handlePercentageClick(25)}
                            >
                                25%
                            </div>
                            <div 
                                className="flex items-center justify-center flex-row rounded-full px-[16px] py-[6px] text-xs cursor-pointer bg-baseBackgroundL2 hover:bg-baseBackgroundL3"
                                onClick={() => handlePercentageClick(50)}
                            >
                                50%
                            </div>
                            <div 
                                className="flex items-center justify-center flex-row rounded-full px-[16px] py-[6px] text-xs cursor-pointer bg-baseBackgroundL2 hover:bg-baseBackgroundL3"
                                onClick={() => handlePercentageClick(75)}
                            >
                                75%
                            </div>
                            <div 
                                className="flex items-center justify-center flex-row rounded-full px-[16px] py-[6px] text-xs cursor-pointer bg-baseBackgroundL2 hover:bg-baseBackgroundL3"
                                onClick={() => handlePercentageClick(100)}
                            >
                                Max
                            </div>
                        </div>
                    </div>
                    <button 
                        type="button" 
                        className={`font-semibold focus:ring-blue-200 focus:none focus:outline-none text-center h-12 rounded-xl text-base px-4 py-2 my-4 ${
                            activeTab === 'buy' 
                                ? 'bg-greenPrimaryButtonBackground text-greenPrimaryButtonText' 
                                : 'bg-red-600 text-white'
                        } active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed`}
                        onClick={handleSubmit}
                        disabled={loading || !price || !quantity}
                    >
                        {loading ? 'Placing...' : activeTab === 'buy' ? 'Buy' : 'Sell'}
                    </button>
                    <div className="flex justify-between flex-row mt-1">
                        <div className="flex flex-row gap-2">
                            <div className="flex items-center">
                                <input 
                                    className="form-checkbox rounded border border-solid border-baseBorderMed bg-base-950 font-light text-transparent shadow-none shadow-transparent outline-none ring-0 ring-transparent checked:border-baseBorderMed checked:bg-base-900 checked:hover:border-baseBorderMed focus:bg-base-900 focus:ring-0 focus:ring-offset-0 focus:checked:border-baseBorderMed cursor-pointer h-5 w-5" 
                                    id="postOnly" 
                                    type="checkbox" 
                                    checked={postOnly}
                                    onChange={(e) => setPostOnly(e.target.checked)}
                                />
                                <label className="ml-2 text-xs">Post Only</label>
                            </div>
                            <div className="flex items-center">
                                <input 
                                    className="form-checkbox rounded border border-solid border-baseBorderMed bg-base-950 font-light text-transparent shadow-none shadow-transparent outline-none ring-0 ring-transparent checked:border-baseBorderMed checked:bg-base-900 checked:hover:border-baseBorderMed focus:bg-base-900 focus:ring-0 focus:ring-offset-0 focus:checked:border-baseBorderMed cursor-pointer h-5 w-5" 
                                    id="ioc" 
                                    type="checkbox" 
                                    checked={ioc}
                                    onChange={(e) => setIoc(e.target.checked)}
                                />
                                <label className="ml-2 text-xs">IOC</label>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    </div>
</div>
}

function LimitButton({ type, setType }: { type: string, setType: any }) {
    return <div className="flex flex-col cursor-pointer justify-center py-2" onClick={() => setType('limit')}>
    <div className={`text-sm font-medium py-1 border-b-2 ${type === 'limit' ? "border-accentBlue text-baseTextHighEmphasis" : "border-transparent text-baseTextMedEmphasis hover:border-baseTextHighEmphasis hover:text-baseTextHighEmphasis"}`}>
        Limit
    </div>
</div>
}

function MarketButton({ type, setType }: { type: string, setType: any }) {
    return  <div className="flex flex-col cursor-pointer justify-center py-2" onClick={() => setType('market')}>
    <div className={`text-sm font-medium py-1 border-b-2 ${type === 'market' ? "border-accentBlue text-baseTextHighEmphasis" : "border-b-2 border-transparent text-baseTextMedEmphasis hover:border-baseTextHighEmphasis hover:text-baseTextHighEmphasis"} `}>
        Market
    </div>
    </div>
}

function BuyButton({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: any }) {
    return <div className={`flex flex-col mb-[-2px] flex-1 cursor-pointer justify-center border-b-2 p-4 ${activeTab === 'buy' ? 'border-b-greenBorder bg-greenBackgroundTransparent' : 'border-b-baseBorderMed hover:border-b-baseBorderFocus'}`} onClick={() => setActiveTab('buy')}>
        <p className="text-center text-sm font-semibold text-greenText">
            Buy
        </p>
    </div>
}

function SellButton({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: any }) {
    return <div className={`flex flex-col mb-[-2px] flex-1 cursor-pointer justify-center border-b-2 p-4 ${activeTab === 'sell' ? 'border-b-redBorder bg-redBackgroundTransparent' : 'border-b-baseBorderMed hover:border-b-baseBorderFocus'}`} onClick={() => setActiveTab('sell')}>
        <p className="text-center text-sm font-semibold text-redText">
            Sell
        </p>
    </div>
}