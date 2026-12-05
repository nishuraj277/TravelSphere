"use client";

import React, { useState } from 'react';
import {
  Compass,
  Heart,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  ArrowRight,
  User,
  UserPlus,
  CheckCircle2,
  KeyRound,
  PartyPopper,
  ArrowLeft,
  Home,
} from 'lucide-react';
import Link from 'next/link';

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  // Form States
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // OTP States
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Success State & Persistent Logged User
  const [loggedUser, setLoggedUser] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('peacely_logged_user');
  });
  const [isSuccess, setIsSuccess] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(localStorage.getItem('peacely_logged_user'));
  });
  const [successMessage, setSuccessMessage] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    const savedUser = localStorage.getItem('peacely_logged_user');
    return savedUser ? `Welcome back, ${savedUser}! Your session is active.` : '';
  });

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const isNumericInput = /^\d/.test(identifier);

  // Validation Helpers
  const validateIdentifier = (value: string) => {
    if (!value) return false;
    if (/^\d/.test(value)) {
      if (countryCode.trim() === '+91') {
        return value.length === 10;
      }
      return value.length >= 7 && value.length <= 15;
    }
    const emailRegex = /^[^\s@]+@gmail\.com$/i;
    return emailRegex.test(value);
  };

  const validatePassword = (pass: string) => {
    const minLength = pass.length >= 8;
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const hasNumber = /\d/.test(pass);
    const hasSpecialChar = /[@#$%^&*()_+=\-]/.test(pass);
    return minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
  };

  const handleGetOtp = () => {
    if (/^\d/.test(identifier) && countryCode.trim() === '+91' && identifier.length !== 10) {
      showNotification("Please enter a valid 10-digit mobile number for India (+91).", "error");
      return;
    }

    if (!validateIdentifier(identifier)) {
      showNotification("Please enter a valid phone number or Gmail", "error");
      return;
    }

    setOtpSent(true);
    const destination = isNumericInput ? `${countryCode} ${identifier}` : identifier;
    showNotification(`OTP sent successfully to ${destination}! (Use any 6 digits like 123456)`, "success");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateIdentifier(identifier)) {
      showNotification("Invalid email format or incorrect mobile number length!", "error");
      return;
    }

    if (!validatePassword(password)) {
      showNotification("Password must be at least 8 characters long and include 1 uppercase, 1 lowercase, 1 number, and 1 special character!", "error");
      return;
    }

    if (isForgotPassword) {
      if (!otpSent || !otp) {
        showNotification("Please verify OTP before resetting password.", "error");
        return;
      }
      if (password !== confirmPassword) {
        showNotification("Passwords do not match!", "error");
        return;
      }
      showNotification("Password reset successfully! Please sign in.", "success");
      setIsForgotPassword(false);
      setPassword('');
      setConfirmPassword('');
      setOtp('');
      setOtpSent(false);
      return;
    }

    if (isSignUp) {
      if (password !== confirmPassword) {
        showNotification("Passwords do not match!", "error");
        return;
      }
      if (!otpSent) {
        showNotification("Please click 'Get OTP' to verify your account first!", "error");
        return;
      }
      if (!otp) {
        showNotification("Please enter the verification OTP code.", "error");
        return;
      }

      localStorage.setItem('peacely_logged_user', identifier);
      setLoggedUser(identifier);
      setSuccessMessage("Your account has been successfully created.");
      setIsSuccess(true);
    } else {
      const FAKE_VALID_EMAIL = "nishu@gmail.com";
      const FAKE_VALID_PASS = "Nishu@123";

      if (identifier !== FAKE_VALID_EMAIL || password !== FAKE_VALID_PASS) {
        showNotification("Invalid username or password. Please check your credentials.", "error");
        return;
      }

      if (!otpSent) {
        showNotification("Please click 'Get OTP' to verify your sign-in first!", "error");
        return;
      }
      if (!otp) {
        showNotification("Please enter the verification OTP code.", "error");
        return;
      }

      localStorage.setItem('peacely_logged_user', identifier);
      setLoggedUser(identifier);
      setSuccessMessage(`You have successfully signed in with ${identifier}.`);
      setIsSuccess(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('peacely_logged_user');
    setLoggedUser(null);
    setIsSuccess(false);
    setIdentifier('');
    setPassword('');
    setOtp('');
    setOtpSent(false);
    showNotification("Logged out successfully.", "success");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white overflow-hidden relative">
      {notification && (
        <div
          className={`absolute top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold text-white transition-all animate-bounce ${
            notification.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{notification.message}</span>
        </div>
      )}

      <div className="w-screen h-screen bg-white flex flex-col md:flex-row overflow-hidden">
        {/* Left Side: Brand Visual & Features (50%) */}
        <div className="relative w-full md:w-1/2 h-full flex flex-col justify-between p-10 lg:p-14 text-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1400')`,
            }}
          >
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-black/30" />
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center backdrop-blur-md">
              <span className="text-amber-400 font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Travel<span className="text-sky-400">Peacely</span>
              </h1>
              <p className="text-[10px] tracking-widest uppercase text-gray-300 font-medium">
                Explore Peacefully
              </p>
            </div>
          </div>

          <div className="relative z-10 my-auto py-6">
            <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight mb-3">
              {isForgotPassword
                ? "Reset Password,"
                : isSignUp
                ? "Join Our Community,"
                : "Welcome Back,"}
              <br />
              Let’s Start Your <span className="text-sky-400">Journey</span>
            </h2>
            <p className="text-gray-200 text-sm lg:text-base mb-8 max-w-md">
              {isForgotPassword
                ? "Don't worry! Enter your registered email or phone to reset your password securely."
                : isSignUp
                ? "Create an account to unlock personalized recommendations, save itineraries, and connect with fellow travelers."
                : "Sign in to access your saved trips, itineraries, bookings and personalized travel recommendations."}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Compass className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Access Your Plans</h4>
                  <p className="text-xs text-gray-300">
                    View your saved itineraries & bookings
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Heart className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">
                    Get Personalized Recommendations
                  </h4>
                  <p className="text-xs text-gray-300">
                    Discover destinations based on your interests
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <ShieldCheck className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Stay Connected</h4>
                  <p className="text-xs text-gray-300">
                    Join our travel community & share experiences
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-end">
            <div>
              <p className="italic font-serif text-lg tracking-wide text-sky-200">
                Good Vibes
              </p>
              <p className="italic font-serif text-2xl tracking-wide font-bold text-white">
                Better Journeys ✈️
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form / Success Container (50%) */}
        <div className="relative w-full md:w-1/2 h-full bg-white flex flex-col justify-center px-10 lg:px-20 overflow-y-auto z-20">
          <div className="absolute top-6 left-10 lg:left-20">
            <Link
              href="/"
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-sky-50 text-gray-600 hover:text-sky-600 text-xs font-semibold transition-all shadow-sm border border-gray-200 hover:border-sky-200"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          {isSuccess ? (
            <div className="max-w-md w-full mx-auto text-center py-10 animate-fadeIn mt-10">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <PartyPopper className="w-10 h-10 animate-bounce" />
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
                {isSignUp ? `You're All Set!` : "Welcome Back! 🎉"}
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Logged in as: <strong className="text-sky-600">{loggedUser}</strong>
              </p>
              <p className="text-xs text-gray-500 mb-8">
                {successMessage} Your session is securely saved.
              </p>

              <div className="space-y-3">
                <Link
                  href="/"
                  className="cursor-pointer w-full py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Destinations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Added View Profile Button */}
                <Link
                  href="/profile"
                  className="cursor-pointer w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-gray-200 shadow-sm"
                >
                  <User className="w-4 h-4 text-sky-600" />
                  <span>View Profile</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="cursor-pointer w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-semibold border border-rose-200 transition-all"
                >
                  Log Out (Clear Saved Session)
                </button>
              </div>
            </div>
          ) : (
            <div className={`max-w-md w-full mx-auto mt-10 ${isSignUp ? 'py-3' : 'py-8'}`}>
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {isForgotPassword
                      ? "Reset Password"
                      : isSignUp
                      ? "Create Account"
                      : "Sign In"}
                  </h2>
                  {isForgotPassword && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(false);
                        setOtpSent(false);
                        setOtp('');
                      }}
                      className="cursor-pointer text-xs text-sky-600 font-semibold flex items-center gap-1 hover:underline"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                    </button>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  {isForgotPassword
                    ? "Verify your account via OTP to set a new password."
                    : isSignUp
                    ? "Please enter your details to create an account."
                    : "Use demo ID: nishu@gmail.com / Pass: Nishu@123"}
                </p>
              </div>

              {/* Toggle Tabs */}
              {!isForgotPassword && (
                <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl mb-4 relative z-30">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUp(false);
                      setIdentifier('');
                      setPassword('');
                      setOtpSent(false);
                      setOtp('');
                    }}
                    className={`cursor-pointer flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                      !isSignUp
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    <User className="w-4 h-4" /> Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUp(true);
                      setFullName('');
                      setIdentifier('');
                      setPassword('');
                      setConfirmPassword('');
                      setOtpSent(false);
                      setOtp('');
                    }}
                    className={`cursor-pointer flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isSignUp
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" /> Create Account
                  </button>
                </div>
              )}

              {/* Workable Form */}
              <form
                className={isSignUp || isForgotPassword ? "space-y-2.5" : "space-y-4"}
                onSubmit={handleSubmit}
              >
                {isSignUp && !isForgotPassword && (
                  <div>
                    <label className="block text-[11px] font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 flex items-center pointer-events-none text-gray-400 z-10">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        autoComplete="off"
                        required={isSignUp}
                        className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-gray-800 placeholder-gray-400"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-medium text-gray-700 mb-1">
                    Email or Phone Number
                  </label>
                  <div className="relative flex items-center">
                    {isNumericInput ? (
                      <div className="absolute left-2 flex items-center z-10 bg-gray-100 px-1 py-0.5 rounded-lg border border-gray-200">
                        <input
                          type="text"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="bg-transparent text-[11px] font-semibold text-gray-700 focus:outline-none w-10 text-center"
                          maxLength={5}
                        />
                      </div>
                    ) : (
                      <span className="absolute left-3 flex items-center pointer-events-none text-gray-400 z-10">
                        <Mail className="w-4 h-4" />
                      </span>
                    )}

                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. nishu@gmail.com"
                      autoComplete="off"
                      required
                      className={`w-full ${
                        isNumericInput ? 'pl-16' : 'pl-10'
                      } pr-24 py-2 text-xs bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-gray-800 placeholder-gray-400`}
                    />

                    {identifier.length > 2 && (
                      <button
                        type="button"
                        onClick={handleGetOtp}
                        className="cursor-pointer absolute right-1.5 top-1/2 -translate-y-1/2 bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 rounded-lg text-[10px] font-semibold transition-all shadow-sm z-10"
                      >
                        {otpSent ? "Resend OTP" : "Get OTP"}
                      </button>
                    )}
                  </div>
                </div>

                {otpSent && (
                  <div className="animate-fadeIn">
                    <label className="block text-[11px] font-medium text-gray-700 mb-1">
                      Enter OTP Code
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 flex items-center pointer-events-none text-gray-400 z-10">
                        <KeyRound className="w-4 h-4 text-sky-500" />
                      </span>
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="Enter 6-digit OTP code"
                        maxLength={6}
                        required
                        className="w-full pl-10 pr-4 py-2 text-xs bg-sky-50/30 border border-sky-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-gray-800 placeholder-gray-400 font-semibold tracking-wider"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[11px] font-medium text-gray-700">
                      {isForgotPassword ? "New Password" : "Password"}
                    </label>
                    {!isSignUp && !isForgotPassword && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsForgotPassword(true);
                          setOtpSent(false);
                          setOtp('');
                        }}
                        className="cursor-pointer text-xs text-sky-600 hover:underline font-medium bg-transparent border-none p-0"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 flex items-center pointer-events-none text-gray-400 z-10">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        isForgotPassword ? "Enter new password" : "Enter your password"
                      }
                      autoComplete="new-password"
                      required
                      className="w-full pl-10 pr-10 py-2 text-xs bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-gray-800 placeholder-gray-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 flex items-center cursor-pointer text-gray-400 hover:text-gray-600 z-10 bg-transparent border-none p-0"
                    >
                      {showPassword ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Demo login: nishu@gmail.com / Nishu@123
                  </p>
                </div>

                {(isSignUp || isForgotPassword) && (
                  <div>
                    <label className="block text-[11px] font-medium text-gray-700 mb-1">
                      {isForgotPassword ? "Confirm New Password" : "Confirm Password"}
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 flex items-center pointer-events-none text-gray-400 z-10">
                        <Lock className="w-4 h-4" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                        className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-gray-800 placeholder-gray-400"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="cursor-pointer w-full mt-1 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>
                    {isForgotPassword
                      ? "Reset Password"
                      : isSignUp
                      ? "Create Account"
                      : "Sign In"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {!isForgotPassword && (
                <>
                  <div className="relative flex py-3 items-center">
                    <div className="grow border-t border-gray-200"></div>
                    <span className="shrink mx-4 text-gray-400 text-[11px]">
                      or continue with
                    </span>
                    <div className="grow border-t border-gray-200"></div>
                  </div>

                  <div className="space-y-2.5">
                    {isSignUp && (
                      <button
                        type="button"
                        className="cursor-pointer w-full max-w-[320px] mx-auto py-2 bg-gray-50 hover:bg-sky-50/50 border border-gray-200 hover:border-sky-200 text-gray-700 hover:text-sky-600 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all group shadow-sm"
                      >
                        <Phone className="w-4 h-4 text-sky-500" />
                        <span>Continue with Mobile Number</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-sky-500 transition-colors" />
                      </button>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        className="cursor-pointer flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all text-xs font-medium text-gray-700"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          />
                        </svg>
                        Google
                      </button>

                      <button
                        type="button"
                        className="cursor-pointer flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all text-xs font-medium text-gray-700"
                      >
                        <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.31c.67-.82 1.12-1.95.99-3.08-.97.04-2.16.65-2.85 1.47-.61.71-1.14 1.84-1 2.95 1.08.08 2.19-.53 2.86-1.34z" />
                        </svg>
                        Apple
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}