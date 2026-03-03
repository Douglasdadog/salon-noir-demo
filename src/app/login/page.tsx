"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, Lock, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CREDENTIALS = {
  admin: { password: "admin123", redirect: "/dashboard/admin" },
  user: { password: "user123", redirect: "/dashboard/user" },
};

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [shake, setShake] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cred = CREDENTIALS[username as keyof typeof CREDENTIALS];
    if (cred && cred.password === password) {
      setFadeOut(true);
      setTimeout(() => router.push(cred.redirect), 400);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal-950 px-4">
      <AnimatePresence mode="wait">
        {!fadeOut ? (
          <motion.div
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`w-full max-w-md ${shake ? "animate-shake" : ""}`}
          >
            <div className="rounded-2xl border border-charcoal-700/50 bg-charcoal-900/80 p-8 shadow-xl backdrop-blur">
              <div className="mb-8 text-center">
                <h1 className="font-serif text-2xl font-semibold text-gold-500">
                  Salon Noir
                </h1>
                <p className="mt-2 text-sm text-charcoal-400">Sign in to continue</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal-300">
                    Username
                  </label>
                  <div className="relative mt-2">
                    <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-500" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-lg border border-charcoal-600 bg-charcoal-800/50 py-3 pl-10 pr-4 text-white placeholder-charcoal-500 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/50"
                      placeholder="admin or user"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-300">
                    Password
                  </label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-500" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-lg border border-charcoal-600 bg-charcoal-800/50 py-3 pl-10 pr-4 text-white placeholder-charcoal-500 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/50"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold-500 py-3 font-semibold text-charcoal-950 transition hover:bg-gold-400"
                >
                  <LogIn className="h-5 w-5" />
                  Sign In
                </button>
              </form>
              <p className="mt-6 text-center text-xs text-charcoal-500">
                Demo: admin/admin123 or user/user123
              </p>
            </div>
            <Link
              href="/"
              className="mt-6 block text-center text-sm text-gold-500 hover:text-gold-400"
            >
              ← Back to Home
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="exit"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gold-500"
          >
            Redirecting...
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
