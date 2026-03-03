"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StyleConsultant from "@/components/StyleConsultant";
import BookingWizard from "@/components/BookingWizard";

type Tab = "consultant" | "booking";

export default function UserDashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("consultant");

  return (
    <div className="min-h-screen bg-charcoal-950 text-charcoal-100">
      <header className="border-b border-charcoal-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <span className="font-serif text-xl font-semibold text-gold-500">
            Salon Noir
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <button
              onClick={() => setActiveTab("consultant")}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                activeTab === "consultant"
                  ? "bg-gold-500/20 text-gold-400"
                  : "text-charcoal-400 hover:text-white"
              }`}
            >
              Style Consultant
            </button>
            <button
              onClick={() => setActiveTab("booking")}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                activeTab === "booking"
                  ? "bg-gold-500/20 text-gold-400"
                  : "text-charcoal-400 hover:text-white"
              }`}
            >
              Book Appointment
            </button>
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg border border-charcoal-600 px-3 py-2 text-xs text-charcoal-300 hover:bg-charcoal-800/50 sm:px-4 sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {activeTab === "consultant" ? (
            <motion.div
              key="consultant"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <StyleConsultant />
            </motion.div>
          ) : (
            <motion.div
              key="booking"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <BookingWizard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
