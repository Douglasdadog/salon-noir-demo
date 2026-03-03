"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Scissors,
  Sparkles,
  Palette,
  ChevronRight,
  Check,
  Calendar,
} from "lucide-react";

const CATEGORIES = [
  { id: "hair", name: "Hair", icon: Scissors },
  { id: "beard", name: "Beard", icon: Sparkles },
  { id: "color", name: "Color", icon: Palette },
];

const STYLISTS = [
  {
    id: "1",
    name: "Marcus Reyes",
    specialty: "Master Barber",
    rating: 4.9,
    rate: "₱600 - ₱1,200",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  },
  {
    id: "2",
    name: "Elena Santos",
    specialty: "Color Expert",
    rating: 4.8,
    rate: "₱800 - ₱2,500",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  },
  {
    id: "3",
    name: "Jake Torres",
    specialty: "Beard Specialist",
    rating: 4.9,
    rate: "₱400 - ₱900",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
  },
  {
    id: "4",
    name: "Sofia Cruz",
    specialty: "Senior Stylist",
    rating: 4.7,
    rate: "₱500 - ₱1,500",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  },
];

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM",
];

const DATES = ["Mar 4", "Mar 5", "Mar 6", "Mar 7", "Mar 8"];

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<string | null>(null);
  const [stylist, setStylist] = useState<(typeof STYLISTS)[0] | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);

  const canProceed = () => {
    if (step === 1) return category;
    if (step === 2) return stylist;
    if (step === 3) return date && time;
    return true;
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      toast.success("Appointment confirmed! See you soon.");
      setStep(1);
      setCategory(null);
      setStylist(null);
      setDate(null);
      setTime(null);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl font-semibold text-gold-500 sm:text-4xl">
        Booking Wizard
      </h1>
      <p className="mt-2 text-charcoal-400">
        Book your appointment in a few simple steps
      </p>

      <div className="mt-8 flex gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-1.5 flex-1 rounded-full ${
              s <= step ? "bg-gold-500" : "bg-charcoal-700"
            }`}
          />
        ))}
      </div>

      <div className="mt-10 min-h-[320px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-lg font-semibold text-white">
                1. Select Service Category
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`flex flex-col items-center gap-3 rounded-xl border p-6 transition ${
                      category === cat.id
                        ? "border-gold-500 bg-gold-500/10"
                        : "border-charcoal-600 hover:border-charcoal-500"
                    }`}
                  >
                    <cat.icon className="h-10 w-10 text-gold-500" />
                    <span className="font-medium text-white">{cat.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-lg font-semibold text-white">
                2. Choose Your Stylist
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {STYLISTS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStylist(s)}
                    className={`flex items-center gap-4 rounded-xl border p-4 transition ${
                      stylist?.id === s.id
                        ? "border-gold-500 bg-gold-500/10"
                        : "border-charcoal-600 hover:border-charcoal-500"
                    }`}
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                      <Image
                        src={s.image}
                        alt={s.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-white">{s.name}</p>
                      <p className="text-sm text-gold-400">{s.specialty}</p>
                      <p className="text-sm text-charcoal-400">
                        {s.rating}/5 · {s.rate}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-lg font-semibold text-white">
                3. Select Date & Time
              </h2>
              <div>
                <p className="mb-3 text-sm text-charcoal-400">Date</p>
                <div className="flex flex-wrap gap-2">
                  {DATES.map((d) => (
                    <button
                      key={d}
                      onClick={() => setDate(d)}
                      className={`rounded-lg px-4 py-2 text-sm transition ${
                        date === d
                          ? "bg-gold-500 text-charcoal-950"
                          : "border border-charcoal-600 hover:border-gold-500/50"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm text-charcoal-400">Time</p>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTime(t)}
                      className={`rounded-lg px-4 py-2 text-sm transition ${
                        time === t
                          ? "bg-gold-500 text-charcoal-950"
                          : "border border-charcoal-600 hover:border-gold-500/50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-lg font-semibold text-white">
                4. Confirm Booking
              </h2>
              <div className="rounded-xl border border-charcoal-600 bg-charcoal-900/50 p-6">
                <div className="space-y-3">
                  <p>
                    <span className="text-charcoal-500">Service:</span>{" "}
                    <span className="text-white capitalize">{category}</span>
                  </p>
                  <p>
                    <span className="text-charcoal-500">Stylist:</span>{" "}
                    <span className="text-white">{stylist?.name}</span>
                  </p>
                  <p>
                    <span className="text-charcoal-500">Date & Time:</span>{" "}
                    <span className="text-white">
                      {date} at {time}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-10 flex justify-between">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className="rounded-lg border border-charcoal-600 px-6 py-2.5 text-sm font-medium text-charcoal-400 transition disabled:opacity-40 hover:bg-charcoal-800/50"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className="flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-2.5 text-sm font-semibold text-charcoal-950 transition disabled:opacity-40 hover:bg-gold-400"
        >
          {step === 4 ? (
            <>
              <Check className="h-4 w-4" />
              Confirm
            </>
          ) : (
            <>
              Next
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
