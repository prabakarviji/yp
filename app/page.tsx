"use client";

import { useState } from "react";

// Newsletter Modal Component
function NewsletterModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Successfully subscribed! 🎉' });
        setName("");
        setEmail("");
        setTimeout(() => {
          onClose();
          setMessage(null);
        }, 2000);
      } else {
        setMessage({ type: 'error', text: data.error || 'Something went wrong' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to subscribe. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Join Our Newsletter</h2>
          <p className="text-gray-400 text-sm">Stay updated with the latest in Physical AI</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#14AED5] transition-colors"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#14AED5] transition-colors"
              placeholder="Enter your email"
            />
          </div>

          {/* Message */}
          {message && (
            <div className={`p-3 rounded-lg text-sm ${message.type === 'success'
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
              {message.text}
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-[#14AED5] to-[#76DC00] text-black font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Subscribing...
              </span>
            ) : (
              'Subscribe'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

// Navigation Component
function Navigation() {
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4">
      {/* Logo */}
      <div className="flex items-center">
        <a href="/">
          <svg fill="none" viewBox="0 0 119 49" className="h-8 w-auto lg:h-9">
            <path fill="#14AED5" d="M14.704 8.38v4.481H10.45V8.51c0-3.443-.524-4.807-2.618-4.807-2.03 0-2.553 1.69-2.553 5.262v2.273c0 1.95.59 4.028 1.57 5.782l5.302 9.289c1.637 2.858 2.553 5.52 2.553 8.704v3.183c0 7.275-1.178 10.328-7.069 10.328-5.628 0-6.872-2.404-6.872-8.185v-5.196h4.254v5.066c0 3.508.524 4.872 2.684 4.872 2.487 0 2.749-1.948 2.749-6.236v-3.248c0-2.338-.393-4.287-1.31-5.976l-5.628-9.938c-1.702-2.923-2.422-5.327-2.422-6.95v-2.729C1.09 3.248 2.53.26 7.832.26c5.628 0 6.872 2.273 6.872 8.12ZM21.078.973h5.236c5.825 0 8.247 1.104 8.247 6.106v13.446c0 5.002-2.422 6.106-8.247 6.106h-1.178v21.111h-4.058V.974Zm4.058 3.443V23.19h1.113c3.6 0 4.058-1.3 4.058-5.327v-8.12c0-4.027-.458-5.326-4.058-5.326h-1.113ZM40.205.974h6.218c5.825 0 8.181 1.104 8.181 6.106v10.588c0 3.703-1.113 5.262-5.105 5.586 4.189.26 5.432 1.754 5.432 5.587v18.902h-4.32V30.27c0-4.222-.72-5.262-4.843-5.262h-1.505v22.735h-4.058V.974Zm4.058 3.443V21.5h1.44c4.058 0 4.647-1.17 4.647-5.262V9.743c0-4.092-.59-5.326-4.647-5.326h-1.44ZM90.426.974h4.058v43.067h7.33v3.702H90.426V.974Zm15.994 0h11.258v3.703h-7.2V21.5h6.872v3.702h-6.872v18.838h7.396v3.702H106.42V.974Z"></path>
            <path fill="#76DC00" d="M62.655.974h4.32v46.77h-4.32V.974Zm9.083 0h13.81v3.703h-4.843v43.067h-4.123V4.677h-4.844V.974Z"></path>
          </svg>
        </a>
      </div>

      {/* Center Navigation */}
      <div className="hidden md:flex items-center gap-1 bg-[#1a1a1a]/80 backdrop-blur-md rounded-full px-2 py-1.5 border border-gray-800">
        <a href="#" className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">
          Overview
        </a>
        <a href="#" className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">
          Technology
        </a>
        <div className="relative">
          <button
            onClick={() => setIsTestimonialsOpen(!isTestimonialsOpen)}
            className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1"
          >
            Industries
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <a href="#" className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">
          Team
        </a>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* <a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">
          Log In
        </a> */}
        {/* <a
          href="#"
          className="px-4 py-2 text-sm bg-transparent border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Join Our Newsletter
        </a> */}
      </div>
    </nav>
  );
}

// Circuit Lines SVG Component
function CircuitLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left side circuit lines */}
        <path
          d="M0 250 H200 L250 200 H350"
          stroke="url(#greenGradient)"
          strokeWidth="1"
          className="animate-circuit opacity-40"
        />
        <path
          d="M0 280 H150 L200 230 H300"
          stroke="url(#greenGradient)"
          strokeWidth="1"
          className="animate-circuit opacity-30"
          style={{ animationDelay: "0.5s" }}
        />
        <path
          d="M0 310 H180 L230 260 H400 L450 210"
          stroke="url(#greenGradient)"
          strokeWidth="1"
          className="animate-circuit opacity-50"
          style={{ animationDelay: "1s" }}
        />

        {/* Center to chip connections */}
        <path
          d="M350 200 L550 200 L600 160"
          stroke="url(#greenGradient)"
          strokeWidth="1.5"
          className="animate-circuit opacity-60"
        />

        {/* Right side circuit lines */}
        <path
          d="M750 160 L800 200 H1000 L1050 250 H1200"
          stroke="url(#greenGradient)"
          strokeWidth="1.5"
          className="animate-circuit opacity-60"
        />
        <path
          d="M850 200 H1100 L1150 250 H1200"
          stroke="url(#greenGradient)"
          strokeWidth="1"
          className="animate-circuit opacity-40"
          style={{ animationDelay: "0.7s" }}
        />
        <path
          d="M900 230 H1050 L1100 280 H1200"
          stroke="url(#greenGradient)"
          strokeWidth="1"
          className="animate-circuit opacity-30"
          style={{ animationDelay: "1.2s" }}
        />

        {/* Node dots - left */}
        <circle cx="200" cy="250" r="6" fill="#22c55e" className="animate-pulse-glow opacity-60" />
        <circle cx="150" cy="280" r="4" fill="#22c55e" className="animate-pulse-glow opacity-40" style={{ animationDelay: "0.3s" }} />
        <circle cx="180" cy="310" r="5" fill="#22c55e" className="animate-pulse-glow opacity-50" style={{ animationDelay: "0.6s" }} />

        {/* Node dots - right */}
        <circle cx="1000" cy="250" r="6" fill="#22c55e" className="animate-pulse-glow opacity-60" />
        <circle cx="1100" cy="250" r="4" fill="#22c55e" className="animate-pulse-glow opacity-40" style={{ animationDelay: "0.4s" }} />
        <circle cx="1050" cy="280" r="5" fill="#22c55e" className="animate-pulse-glow opacity-50" style={{ animationDelay: "0.8s" }} />

        <defs>
          <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
            <stop offset="50%" stopColor="#22c55e" stopOpacity="1" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// Floating Node Component
function FloatingNode({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <div
      className={`absolute w-10 h-10 rounded-lg bg-[#1a1a1a]/80 backdrop-blur border border-gray-700/50 flex items-center justify-center animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="w-3 h-3 rounded-sm bg-gray-600/50" />
    </div>
  );
}

// Chip Component
function ChipComponent() {
  return (
    <div className="relative animate-float">
      {/* Glow effect */}
      <div className="absolute -inset-8 bg-green-500/20 rounded-full blur-3xl" />

      {/* Chip container */}
      <div className="relative w-32 h-36 rounded-xl bg-gradient-to-b from-[#1a3a1a] to-[#0a1a0a] border border-green-900/50 chip-glow flex flex-col items-center justify-center p-4">
        {/* Top connector */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-t-sm" />

        {/* Chip surface */}
        <div className="w-full h-full rounded-lg bg-gradient-to-br from-[#1a3a1a] to-[#0a2a0a] border border-green-800/30 flex flex-col items-center justify-center">
          {/* EQTY Logo */}
          <div className="text-green-400 font-bold text-lg tracking-wider mb-2">EQTY</div>

          {/* Grid pattern */}
          <div className="grid grid-cols-4 gap-1">
            {[...Array(16)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-sm bg-green-900/50 animate-pulse-glow"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        {/* Side pins */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-1 bg-gray-500 mb-1" />
          ))}
        </div>
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-1 bg-gray-500 mb-1" />
          ))}
        </div>
      </div>
    </div>
  );
}

// Wave Background Component
function WaveBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Multiple wave layers */}
      <div className="absolute bottom-0 left-0 right-0 h-[500px]">
        <svg
          className="absolute w-[200%] h-full animate-wave"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.15 }}
        >
          <path
            d="M0,160 C320,260 420,60 720,160 C1020,260 1120,60 1440,160 L1440,320 L0,320 Z"
            fill="url(#waveGradient1)"
          />
          <defs>
            <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="absolute w-[200%] h-full animate-wave"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.1, animationDelay: "-5s" }}
        >
          <path
            d="M0,200 C240,100 360,280 720,180 C1080,80 1200,260 1440,180 L1440,320 L0,320 Z"
            fill="url(#waveGradient2)"
          />
          <defs>
            <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="absolute w-[200%] h-full animate-wave"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.08, animationDelay: "-10s" }}
        >
          <path
            d="M0,140 C280,240 400,40 720,140 C1040,240 1160,40 1440,140 L1440,320 L0,320 Z"
            fill="url(#waveGradient3)"
          />
          <defs>
            <linearGradient id="waveGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

// Icon Components
function RoboticsIcon() {
  return (
    <svg className="w-5 h-5 text-[#14AED5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 14.5M14.25 3.104c.251.023.501.05.75.082M19.8 14.5l-1.5 1.5m-11.6-1.5l1.5 1.5m6.3 0l3 3m-9.3-3l-3 3m3-3v3m6-3v3" />
    </svg>
  );
}

function VisionIcon() {
  return (
    <svg className="w-5 h-5 text-[#76DC00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ChipIcon() {
  return (
    <svg className="w-5 h-5 text-[#14AED5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
    </svg>
  );
}

// Partner Card Component
function PartnerCard({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <div className="group flex flex-col items-center justify-center w-46 h-28 px-4 rounded-xl bg-[#1a1a1a]/80 backdrop-blur border border-gray-800 hover:bg-[#1a1a1a] hover:border-gray-700 transition-all duration-300 cursor-pointer">
      {/* Icon */}
      <div className="w-10 h-10 rounded-lg bg-[#2a2a2a] flex items-center justify-center mb-2 transition-colors">
        {icon}
      </div>
      <span className="text-sm text-gray-300 font-medium text-center">{title}</span>
    </div>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Background Effects */}
      <CircuitLines />
      <WaveBackground />

      {/* Floating Nodes */}
      <FloatingNode className="top-32 left-20" delay={0} />
      <FloatingNode className="top-48 left-48" delay={0.5} />
      <FloatingNode className="top-36 right-24" delay={1} />
      <FloatingNode className="top-52 right-56" delay={1.5} />

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20">
        {/* Chip */}
        <div className="mb-12">
          {/* <ChipComponent /> */}
        </div>



        {/* Main Heading */}
        <h1 className="text-5xl md:text-9xl font-bold text-center mb-6 tracking-tight">
          <span className="gradient-text">Yours Physically</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-400 text-center mb-10 max-w-xl">
          <br />
          Introducing Our Physical AI Lab
          <br />
          the Robotic Era.
        </p>

        {/* CTA Button */}
        <button className="group flex items-center gap-3 px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-all duration-300 btn-glow">
          <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          Coming Soon ⚡
        </button>

        {/* Preorders Section */}
        <div className="mt-20 flex flex-col items-center">
          <p className="text-sm text-gray-500 mb-6">Focusing on</p>

          {/* Partner Cards */}
          <div className="flex gap-4">
            <PartnerCard title="Robotics & Autonomy" icon={<RoboticsIcon />} />
            <PartnerCard title="Perception & Vision" icon={<VisionIcon />} />
            <PartnerCard title="Edge AI Intelligence" icon={<ChipIcon />} />
          </div>
        </div>
      </div>
    </main>
  );
}
