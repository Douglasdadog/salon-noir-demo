"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LogOut,
  DollarSign,
  Calendar,
  Users,
  Package,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import { motion } from "framer-motion";

const STATIONS = [
  { id: "1", name: "Marcus Reyes" },
  { id: "2", name: "Elena Santos" },
  { id: "3", name: "Jake Torres" },
  { id: "4", name: "Sofia Cruz" },
];

const COMMISSION_DATA = [
  { name: "Marcus Reyes", revenue: 4200, commission: 1260 },
  { name: "Elena Santos", revenue: 3800, commission: 1140 },
  { name: "Jake Torres", revenue: 2500, commission: 750 },
  { name: "Sofia Cruz", revenue: 2000, commission: 600 },
];

const INVENTORY = [
  { name: "Pomade", level: 70, low: true },
  { name: "Shampoos", level: 30, low: true },
  { name: "Conditioner", level: 85, low: false },
  { name: "Hair Color", level: 45, low: true },
  { name: "Styling Gel", level: 60, low: false },
];

export default function AdminDashboardPage() {
  const [stationStatus, setStationStatus] = useState<Record<string, boolean>>({
    "1": false,
    "2": true,
    "3": false,
    "4": false,
  });

  const toggleStation = (id: string) => {
    setStationStatus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-charcoal-950 text-charcoal-100">
      <header className="border-b border-charcoal-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <span className="font-serif text-xl font-semibold text-gold-500">
            Salon Noir Admin
          </span>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg border border-charcoal-600 px-4 py-2 text-sm text-charcoal-300 hover:bg-charcoal-800/50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-semibold text-gold-500 sm:text-4xl">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-charcoal-400">
          Manage your salon operations at a glance
        </p>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-white">
            Visual Floor Map
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATIONS.map((station) => (
              <motion.div
                key={station.id}
                layout
                className={`rounded-xl border p-6 transition ${
                  stationStatus[station.id]
                    ? "border-red-500/50 bg-red-500/10"
                    : "border-green-500/50 bg-green-500/10"
                }`}
              >
                <p className="font-semibold text-white">{station.name}</p>
                <p className="mt-1 text-sm text-charcoal-400">
                  {stationStatus[station.id] ? "Occupied" : "Available"}
                </p>
                <button
                  onClick={() => toggleStation(station.id)}
                  className="mt-4 flex items-center gap-2 rounded-lg border border-charcoal-600 bg-charcoal-800/50 px-4 py-2 text-sm font-medium transition hover:bg-charcoal-700/50"
                >
                  {stationStatus[station.id] ? (
                    <>
                      <ToggleRight className="h-5 w-5 text-red-400" />
                      Toggle Status
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="h-5 w-5 text-green-400" />
                      Toggle Status
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-white">Stats Grid</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-xl border border-charcoal-700/50 bg-charcoal-900/50 p-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gold-500/20 p-3">
                  <DollarSign className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <p className="text-sm text-charcoal-400">Daily Revenue</p>
                  <p className="text-2xl font-bold text-gold-500">₱12,400</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-xl border border-charcoal-700/50 bg-charcoal-900/50 p-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gold-500/20 p-3">
                  <Calendar className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <p className="text-sm text-charcoal-400">Appointments Today</p>
                  <p className="text-2xl font-bold text-white">8</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-xl border border-charcoal-700/50 bg-charcoal-900/50 p-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gold-500/20 p-3">
                  <Users className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <p className="text-sm text-charcoal-400">New Clients</p>
                  <p className="text-2xl font-bold text-white">3</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-white">
            Staff Commission (30%)
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-charcoal-700/50">
            <table className="w-full min-w-[400px]">
              <thead>
                <tr className="border-b border-charcoal-700 bg-charcoal-900/50">
                  <th className="px-6 py-4 text-left text-sm font-medium text-charcoal-400">
                    Barber
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-charcoal-400">
                    Revenue
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-charcoal-400">
                    Commission
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMMISSION_DATA.map((row) => (
                  <tr
                    key={row.name}
                    className="border-b border-charcoal-800/50 transition hover:bg-charcoal-800/30"
                  >
                    <td className="px-6 py-4 font-medium text-white">
                      {row.name}
                    </td>
                    <td className="px-6 py-4 text-right text-charcoal-300">
                      ₱{row.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right text-gold-400">
                      ₱{row.commission.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-white">Inventory</h2>
          <div className="mt-4 space-y-4">
            {INVENTORY.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-charcoal-700/50 bg-charcoal-900/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">{item.name}</span>
                  <span
                    className={`text-sm font-medium ${
                      item.low ? "text-red-400" : "text-charcoal-400"
                    }`}
                  >
                    {item.level}%
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-charcoal-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.level}%` }}
                    transition={{ duration: 0.6 }}
                    className={`h-full rounded-full ${
                      item.low ? "bg-red-500" : "bg-gold-500"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
