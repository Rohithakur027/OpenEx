"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

interface LoginModalProps {
  onClose: () => void;
}

export const LoginModal = ({ onClose }: LoginModalProps) => {
  const [isEmailLogin, setIsEmailLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Clear form when switching between login and signup
  useEffect(() => {
    setEmail("");
    setPassword("");
    setName("");
    setConfirmPassword("");
    setError("");
  }, [isSignup, isEmailLogin]);

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      setError("");
      const result = await signIn("google", {
        callbackUrl: "/",
        redirect: false,
      });

      if (result?.error) {
        setError("Failed to sign in with Google");
      } else if (result?.url) {
        router.push(result.url);
        onClose();
      }
    } catch (err) {
      setError("An error occurred during Google sign in");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError("");

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else if (result?.ok) {
        router.push("/profile");
        onClose();
      }
    } catch (err) {
      setError("An error occurred during sign in");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError("");

      // Validate passwords match
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        setIsLoading(false);
        return;
      }

      // Validate password strength
      if (password.length < 6) {
        setError("Password must be at least 6 characters long");
        setIsLoading(false);
        return;
      }

      // Call signup API
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to create account");
        return;
      }

      // Auto-login after successful signup
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Account created but failed to sign in. Please try logging in.");
      } else if (result?.ok) {
        router.push("/profile");
        onClose();
      }
    } catch (err) {
      setError("An error occurred during signup");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-baseBackgroundL1 rounded-lg p-4 sm:p-6 lg:p-8 w-full max-w-md border border-baseBorderLight max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-white">
            {isEmailLogin && isSignup ? "Sign Up" : "Login"}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sm:w-6 sm:h-6"
            >
              <path d="M18 6L6 18"></path>
              <path d="M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        {!isEmailLogin ? (
          <div className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 font-medium rounded-lg px-4 py-3 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </div>
              ) : (
                <>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Continue with Google
                </>
              )}
            </button>

            <div className="flex items-center gap-4 my-2">
              <div className="flex-1 border-t border-baseBorderLight"></div>
              <span className="text-slate-400 text-sm">or</span>
              <div className="flex-1 border-t border-baseBorderLight"></div>
            </div>

            <button
              onClick={() => setIsEmailLogin(true)}
              className="w-full text-center font-medium rounded-lg focus:ring-blue-200 focus:none focus:outline-none hover:opacity-90 disabled:opacity-80 disabled:hover:opacity-80 relative overflow-hidden h-[40px] text-sm px-4 py-2"
            >
              <div className="absolute inset-0 bg-blue-500 opacity-[16%]"></div>
              <div className="flex flex-row items-center justify-center gap-4">
                <p className="text-blue-500">Login with Email</p>
              </div>
            </button>

            <div className="text-center text-sm text-slate-400 mt-4">
              New to OpenEx?{" "}
              <button
                onClick={() => {
                  setIsEmailLogin(true);
                  setIsSignup(true);
                }}
                className="text-accentBlue hover:text-white transition-colors font-medium"
              >
                Sign up with email
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={isSignup ? handleSignup : handleEmailLogin} className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Toggle between Login and Signup */}
            <div className="flex bg-baseBackgroundL2 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setIsSignup(false)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  !isSignup
                    ? "bg-accentBlue text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setIsSignup(true)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  isSignup
                    ? "bg-accentBlue text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Name field - only for signup */}
            {isSignup && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-baseBackgroundL2 border border-baseBorderLight rounded-lg px-3 sm:px-4 py-3 text-white focus:outline-none focus:border-accentBlue text-base"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-300">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-baseBackgroundL2 border border-baseBorderLight rounded-lg px-3 sm:px-4 py-3 text-white focus:outline-none focus:border-accentBlue text-base"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-baseBackgroundL2 border border-baseBorderLight rounded-lg px-3 sm:px-4 py-3 text-white focus:outline-none focus:border-accentBlue text-base"
                placeholder="Enter your password"
                required
                minLength={6}
              />
            </div>

            {/* Confirm Password - only for signup */}
            {isSignup && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-baseBackgroundL2 border border-baseBorderLight rounded-lg px-3 sm:px-4 py-3 text-white focus:outline-none focus:border-accentBlue text-base"
                  placeholder="Confirm your password"
                  required
                  minLength={6}
                />
              </div>
            )}

            {/* Remember me - only for login */}
            {!isSignup && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-baseBorderLight bg-baseBackgroundL2 text-accentBlue focus:ring-accentBlue"
                  />
                  <span className="text-slate-400">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-accentBlue hover:opacity-80"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <div className="flex flex-col gap-3 mt-4 sm:mt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full text-center font-semibold rounded-lg focus:ring-green-200 focus:none focus:outline-none hover:opacity-90 disabled:opacity-80 disabled:hover:opacity-80 disabled:cursor-not-allowed relative overflow-hidden h-10 sm:h-[40px] text-sm px-4 py-2"
              >
                <div className="absolute inset-0 bg-green-500 opacity-[16%]"></div>
                <div className="flex flex-row items-center justify-center gap-2 sm:gap-4">
                  {isLoading ? (
                    <>
                      <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-green-500 text-sm">
                        {isSignup ? "Creating account..." : "Signing in..."}
                      </p>
                    </>
                  ) : (
                    <p className="text-green-500">
                      {isSignup ? "Create Account" : "Login"}
                    </p>
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsEmailLogin(false)}
                className="text-slate-400 hover:text-white text-sm transition-colors py-2"
              >
                ← Back to other options
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};


