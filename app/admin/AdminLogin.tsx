"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Login failed.");
      }

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to sign in right now."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-between px-6 py-10 selection:bg-white selection:text-black">
      {/* Top Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <svg
              className="w-5 h-5 text-black"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              />
              <circle cx="12" cy="13" r="3" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-sans tracking-[0.2em] font-extrabold uppercase">
              PIXEL<span className="text-neutral-400 font-light ml-1">STORE</span>
            </span>
            <span className="text-[9px] tracking-[0.25em] uppercase text-neutral-400 font-mono">
              Admin Console
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs font-mono uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
        >
          ← Back to Store
        </Link>
      </div>

      {/* Centered Login Card */}
      <div className="w-full max-w-md mx-auto my-12">
        <div className="bg-neutral-900/90 border border-white/15 rounded-2xl p-8 sm:p-10 shadow-2xl">
          <div className="mb-8">
            <span className="inline-block px-2.5 py-1 bg-white/10 border border-white/15 rounded-full text-[10px] font-mono uppercase tracking-widest text-neutral-300 mb-3">
              Protected Portal
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Admin Sign In
            </h1>
            <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
              Sign in with your administrator credentials configured in{" "}
              <code className="text-neutral-200 font-mono">.env.local</code> to
              manage contacts and product enquiries.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-2"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="w-full h-11 px-4 rounded-xl bg-black/70 border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full h-11 pl-4 pr-16 rounded-xl bg-black/70 border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-xs font-mono text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-white text-black text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {loading ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>
        </div>
      </div>

      {/* Footer Note */}
      <div className="max-w-6xl w-full mx-auto text-center text-[11px] font-mono text-neutral-500">
        PixelStore Dubai // Monochrome Hardware Studio
      </div>
    </div>
  );
}
