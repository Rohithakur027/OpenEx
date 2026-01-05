"use client";
import { MarketBar } from "@/app/components/MarketBar";
import { SwapUI } from "@/app/components/SwapUI";
import { TradeView } from "@/app/components/TradeView";
import { Depth } from "@/app/components/depth/Depth";
import { AuthWrapper } from "@/app/components/AuthWrapper";
import { useParams } from "next/navigation";

export default function Page() {
    const { market } = useParams();

    return (
        <AuthWrapper>
            <div className="flex flex-col lg:flex-row flex-1">
                {/* Main Trading Area */}
                <div className="flex flex-col flex-1 min-h-0">
                    <MarketBar market={market as string} />
                    <div className="flex flex-col lg:flex-row h-[600px] lg:h-[920px] border-y border-slate-800">
                        {/* Chart Area */}
                        <div className="flex flex-col flex-1 min-h-0">
                            <TradeView market={market as string} />
                        </div>

                        {/* Order Book - Hidden on mobile, shown on larger screens */}
                        <div className="hidden lg:flex flex-col w-[250px] overflow-hidden border-l border-slate-800">
                            <Depth market={market as string} />
                        </div>
                    </div>
                </div>

                {/* Trading Panel */}
                <div className="lg:w-[10px] lg:flex-col lg:border-slate-800 lg:border-l hidden lg:block"></div>
                <div className="lg:w-[250px] lg:flex lg:flex-col">
                    <div className="flex flex-col w-full lg:w-[250px]">
                        <SwapUI market={market as string} />
                    </div>
                </div>

                {/* Mobile Order Book - Collapsible */}
                <div className="lg:hidden border-t border-slate-800">
                    <details className="group">
                        <summary className="flex items-center justify-between p-4 bg-baseBackgroundL2 cursor-pointer hover:bg-baseBackgroundL1 transition-colors">
                            <span className="font-medium text-white">Order Book</span>
                            <svg className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </summary>
                        <div className="border-t border-baseBorderLight">
                            <Depth market={market as string} />
                        </div>
                    </details>
                </div>
            </div>
        </AuthWrapper>
    );
}