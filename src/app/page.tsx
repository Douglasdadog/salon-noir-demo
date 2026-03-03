"use client";

import Link from "next/link";
import Image from "next/image";
import { Scissors, Sparkles, Palette, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { name: "Haircut", price: "₱450", icon: Scissors },
  { name: "Beard Sculpting", price: "₱350", icon: Sparkles },
  { name: "Perm", price: "₱1,800", icon: Zap },
  { name: "Color", price: "₱2,500", icon: Palette },
];

const stylists = [
  { name: "Marcus Reyes", role: "Master Barber", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { name: "Elena Santos", role: "Color Expert", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
  { name: "Jake Torres", role: "Beard Specialist", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
  { name: "Sofia Cruz", role: "Senior Stylist", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-charcoal-950 text-charcoal-100">
      <header className="border-b border-charcoal-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <span className="font-serif text-xl font-semibold text-gold-500">Salon Noir</span>
          <Link
            href="/login"
            className="rounded-md border border-gold-500/50 bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-400 transition hover:bg-gold-500/20"
          >
            Login
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/50 to-transparent" />
          <motion.div
            className="relative mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              The Art of the Cut
            </h1>
            <p className="mt-6 text-lg text-charcoal-300 sm:text-xl">
              Where precision meets artistry. Experience luxury grooming at its finest.
            </p>
            <Link
              href="/login"
              className="mt-10 inline-flex items-center gap-2 rounded-md bg-gold-500 px-8 py-4 text-base font-semibold text-charcoal-950 shadow-lg transition hover:bg-gold-400"
            >
              Login to Book
            </Link>
          </motion.div>
        </section>

        <section className="border-t border-charcoal-800/50 px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-center text-gold-500 sm:text-4xl">
            Services
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-charcoal-700/50 bg-charcoal-900/50 p-6 transition hover:border-gold-500/30"
              >
                <service.icon className="h-10 w-10 text-gold-500" />
                <h3 className="mt-4 font-semibold text-white">{service.name}</h3>
                <p className="mt-1 text-gold-400">{service.price}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="border-t border-charcoal-800/50 px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-center text-gold-500 sm:text-4xl">
            Meet the Stylists
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stylists.map((stylist, i) => (
              <motion.div
                key={stylist.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-xl border border-charcoal-700/50"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={stylist.image}
                    alt={stylist.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-semibold text-white">{stylist.name}</p>
                    <p className="text-sm text-gold-400">{stylist.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-charcoal-800/50 px-4 py-8 text-center text-sm text-charcoal-500">
        © Salon Noir — The Art of the Cut
      </footer>
    </div>
  );
}
