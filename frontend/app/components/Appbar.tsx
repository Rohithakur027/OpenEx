"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { PrimaryButton, SuccessButton } from "./core/Button"
import { useRouter } from "next/navigation";
import { LoginModal } from "./LoginModal";
import { useSession, signOut } from "next-auth/react";

export const Appbar = () => {
    const route = usePathname();
    const router = useRouter();
    const [showLogin, setShowLogin] = useState(false);
    const { data: session, status } = useSession();
    const isAuthenticated = !!session;

    const handleSignOut = async () => {
        await signOut({ callbackUrl: "/" });
    };

    return (
        <>
            <div className="text-white border-b border-slate-800">
                <div className="flex justify-between items-center p-2">
                    <div className="flex">
                        <div className={`text-xl pl-4 flex flex-col justify-center cursor-pointer text-white`} onClick={() => router.push('/')}>
                            Exchange
                        </div>
                        <div className={`text-sm pt-1 flex flex-col justify-center pl-8 cursor-pointer ${route.startsWith('/markets') ? 'text-white' : 'text-slate-500'}`} onClick={() => router.push('/markets')}>
                            Markets
                        </div>
                        <div className={`text-sm pt-1 flex flex-col justify-center pl-8 cursor-pointer ${route.startsWith('/trade') ? 'text-white' : 'text-slate-500'}`} onClick={() => router.push('/trade/TATA_INR')}>
                            Trade
                        </div>
                    </div>
                    <div className="flex items-center">
                        {isAuthenticated ? (
                            <div className="flex items-center gap-4 p-2 mr-2">
                                <span className="text-slate-300 text-sm">
                                    Welcome, {session.user?.name || session.user?.email}
                                </span>
                                <SuccessButton onClick={() => router.push('/deposit')}>
                                    Deposit
                                </SuccessButton>
                                <PrimaryButton onClick={() => router.push('/withdraw')}>
                                    Withdraw
                                </PrimaryButton>
                                <button
                                    onClick={handleSignOut}
                                    className="text-slate-400 hover:text-white text-sm ml-4 transition-colors"
                                >
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <div className="p-2 mr-2">
                                <SuccessButton onClick={() => setShowLogin(true)}>
                                    Login
                                </SuccessButton>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
        </>
    );
}