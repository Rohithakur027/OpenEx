"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { PrimaryButton, SuccessButton } from "./core/Button"
import { useRouter } from "next/navigation";
import { LoginModal } from "./LoginModal";
import { useSession, signOut } from "next-auth/react";

const navigationItems = [
  { name: 'Markets', path: '/markets', icon: '📊' },
  { name: 'Trade', path: '/trade/TATA_INR', icon: '⚡' },
  { name: 'Profile', path: '/profile', icon: '👤', requiresAuth: true },
];

export const Appbar = () => {
    const route = usePathname();
    const router = useRouter();
    const [showLogin, setShowLogin] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { data: session, status } = useSession();
    const isAuthenticated = !!session;

    const handleSignOut = async () => {
        await signOut({ callbackUrl: "/" });
        router.push("/");
    };

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [route]);

    const filteredNavItems = navigationItems.filter(item =>
        !item.requiresAuth || isAuthenticated
    );

    return (
        <>
            {/* Main Appbar */}
            <div className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800/50 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center h-16 relative">
                        {/* Left Navigation Items */}
                        <div className="hidden lg:flex items-center space-x-2 absolute left-0">
                            {filteredNavItems.slice(0, Math.ceil(filteredNavItems.length / 2)).map((item) => {
                                const isActive = route.startsWith(item.path);
                                return (
                                    <button
                                        key={item.name}
                                        onClick={() => router.push(item.path)}
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? 'bg-accentBlue/10 text-accentBlue border border-accentBlue/20'
                                                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                        }`}
                                    >
                                        <span className="text-base">{item.icon}</span>
                                        <span>{item.name}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Centered Logo & Brand */}
                        <div className="flex items-center justify-center flex-1 lg:flex-none lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-r from-accentBlue to-greenPrimaryButtonBackground rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">₹</span>
                                </div>
                                <div
                                    className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent cursor-pointer hover:from-accentBlue hover:to-greenPrimaryButtonBackground transition-all duration-300"
                                    onClick={() => router.push('/')}
                                >
                                    OpenEx
                                </div>
                            </div>
                        </div>

                        {/* Right Navigation Items & User Actions */}
                        <div className="hidden lg:flex items-center space-x-2 absolute right-0">
                            {filteredNavItems.slice(Math.ceil(filteredNavItems.length / 2)).map((item) => {
                                const isActive = route.startsWith(item.path);
                                return (
                                    <button
                                        key={item.name}
                                        onClick={() => router.push(item.path)}
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? 'bg-accentBlue/10 text-accentBlue border border-accentBlue/20'
                                                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                        }`}
                                    >
                                        <span className="text-base">{item.icon}</span>
                                        <span>{item.name}</span>
                                    </button>
                                );
                            })}
                            <div className="w-px h-6 bg-slate-700 mx-4"></div>
                            {isAuthenticated ? (
                                <div className="flex items-center space-x-3">
                                    <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-sm text-slate-300 truncate max-w-[120px]">
                                            {session.user?.name || session.user?.email?.split('@')[0]}
                                        </span>
                                    </div>
                                    <button
                                        onClick={handleSignOut}
                                        className="px-4 py-2 text-sm text-slate-400 hover:text-white border border-slate-600 rounded-lg hover:border-slate-500 transition-all duration-200"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <SuccessButton onClick={() => setShowLogin(true)} className="px-6 py-2">
                                    Login
                                </SuccessButton>
                            )}
                        </div>

                        {/* Tablet/Desktop Navigation (when not enough space for symmetrical layout) */}
                        <nav className="hidden md:flex lg:hidden items-center space-x-4">
                            {filteredNavItems.map((item) => {
                                const isActive = route.startsWith(item.path);
                                return (
                                    <button
                                        key={item.name}
                                        onClick={() => router.push(item.path)}
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? 'bg-accentBlue/10 text-accentBlue border border-accentBlue/20'
                                                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                        }`}
                                    >
                                        <span className="text-base">{item.icon}</span>
                                        <span>{item.name}</span>
                                    </button>
                                );
                            })}
                        </nav>

                        {/* Tablet/Desktop User Actions (when not enough space for symmetrical layout) */}
                        <div className="hidden md:flex lg:hidden items-center space-x-4 ml-8">
                            {isAuthenticated ? (
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-sm text-slate-300 truncate max-w-[120px]">
                                            {session.user?.name || session.user?.email?.split('@')[0]}
                                        </span>
                                    </div>
                                    <button
                                        onClick={handleSignOut}
                                        className="px-4 py-2 text-sm text-slate-400 hover:text-white border border-slate-600 rounded-lg hover:border-slate-500 transition-all duration-200"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <SuccessButton onClick={() => setShowLogin(true)} className="px-6 py-2">
                                    Login
                                </SuccessButton>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden absolute right-4 top-1/2 transform -translate-y-1/2">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="p-2 text-slate-400 hover:text-white transition-all duration-200 rounded-lg hover:bg-slate-800/50"
                            >
                                <svg
                                    className={`w-6 h-6 transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-90' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    {isMobileMenuOpen ? (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    ) : (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="md:hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)}>
                        <div className={`absolute right-0 top-0 h-full w-80 max-w-[90vw] sm:max-w-[85vw] bg-slate-900 border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                            <div className="flex flex-col h-full">
                                {/* Mobile Header */}
                                <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800">
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-accentBlue to-greenPrimaryButtonBackground rounded-lg flex items-center justify-center">
                                            <span className="text-white font-bold text-xs sm:text-sm">₹</span>
                                        </div>
                                        <span className="text-lg sm:text-xl font-bold text-white">OpenEx</span>
                                    </div>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/50"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Mobile Navigation */}
                                <div className="flex-1 px-4 sm:px-6 py-6 sm:py-8">
                                    <nav className="space-y-1 sm:space-y-2">
                                        {filteredNavItems.map((item) => {
                                            const isActive = route.startsWith(item.path);
                                            return (
                                                <button
                                                    key={item.name}
                                                    onClick={() => {
                                                        router.push(item.path);
                                                        setIsMobileMenuOpen(false);
                                                    }}
                                                    className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                                                        isActive
                                                            ? 'bg-accentBlue/10 text-accentBlue border border-accentBlue/20'
                                                            : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                                    }`}
                                                >
                                                    <span className="text-xl">{item.icon}</span>
                                                    <span className="font-medium">{item.name}</span>
                                                    {isActive && (
                                                        <div className="ml-auto w-2 h-2 bg-accentBlue rounded-full"></div>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </nav>
                                </div>

                                {/* Mobile User Section */}
                                <div className="border-t border-slate-800 p-4 sm:p-6">
                                    {isAuthenticated ? (
                                        <div className="space-y-4">
                                            <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg">
                                                <div className="w-10 h-10 bg-gradient-to-r from-accentBlue to-greenPrimaryButtonBackground rounded-full flex items-center justify-center">
                                                    <span className="text-white font-semibold text-sm">
                                                        {(session.user?.name || session.user?.email)?.[0]?.toUpperCase()}
                                                    </span>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-white font-medium truncate">
                                                        {session.user?.name || 'User'}
                                                    </div>
                                                    <div className="text-slate-400 text-sm truncate">
                                                        {session.user?.email}
                                                    </div>
                                                </div>
                                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    handleSignOut();
                                                    setIsMobileMenuOpen(false);
                                                }}
                                                className="w-full py-3 px-4 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 rounded-lg transition-all duration-200 font-medium"
                                            >
                                                Sign Out
                                            </button>
                                        </div>
                                    ) : (
                                        <SuccessButton
                                            onClick={() => {
                                                setShowLogin(true);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="w-full py-3"
                                        >
                                            Login to OpenEx
                                        </SuccessButton>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
        </>
    );
}