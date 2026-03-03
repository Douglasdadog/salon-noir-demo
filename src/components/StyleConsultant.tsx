"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type FaceShape = "round" | "oval" | "square" | "heart";
type Undertone = "cool" | "warm";

const FACE_SHAPE_STYLES: Record<FaceShape, { title: string; items: string[] }> = {
  round: {
    title: "Best for Round Faces",
    items: ["Textured Crops", "Side Parts", "Volume on Top"],
  },
  oval: {
    title: "Anything goes!",
    items: ["Diverse style gallery — you can pull off almost any look"],
  },
  square: {
    title: "Best for Square Faces",
    items: ["Textured Tops", "Softened Sides", "Quiffs"],
  },
  heart: {
    title: "Best for Heart/Diamond Faces",
    items: ["Long Fringes", "Messy Quiffs", "Medium-length Cuts"],
  },
};

const COOL_COLORS = ["Ash Blonde", "Platinum", "Jet Black", "Cool Red"];
const WARM_COLORS = ["Golden Brown", "Caramel", "Copper", "Honey Blonde"];

const INSPIRATION_IMAGES = [
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=300&fit=crop",
];

export default function StyleConsultant() {
  const [faceShape, setFaceShape] = useState<FaceShape | null>(null);
  const [undertone, setUndertone] = useState<Undertone>("cool");

  return (
    <div className="space-y-16">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-gold-500 sm:text-4xl">
          The Style Consultant
        </h1>
        <p className="mt-2 text-charcoal-400">
          Discover your perfect look with personalized recommendations
        </p>
      </div>

      <section className="rounded-2xl border border-charcoal-700/50 bg-charcoal-900/50 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-white">
          Your Style Profile
        </h2>
        <p className="mt-2 text-charcoal-400">
          Select your face shape for tailored style suggestions
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {(["round", "oval", "square", "heart"] as FaceShape[]).map((shape) => (
            <button
              key={shape}
              onClick={() => setFaceShape(shape)}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium capitalize transition ${
                faceShape === shape
                  ? "bg-gold-500 text-charcoal-950"
                  : "border border-charcoal-600 text-charcoal-300 hover:border-gold-500/50 hover:text-gold-400"
              }`}
            >
              {shape}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {faceShape && (
            <motion.div
              key={faceShape}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 overflow-hidden"
            >
              <div className="rounded-xl border border-charcoal-600/50 bg-charcoal-800/30 p-6">
                <h3 className="font-semibold text-gold-400">
                  {FACE_SHAPE_STYLES[faceShape].title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {FACE_SHAPE_STYLES[faceShape].items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-charcoal-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="rounded-2xl border border-charcoal-700/50 bg-charcoal-900/50 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-white">
          Color Theory
        </h2>
        <p className="mt-2 text-charcoal-400">
          Choose your skin undertone for color recommendations
        </p>
        <div className="mt-6 flex gap-4">
          <button
            onClick={() => setUndertone("cool")}
            className={`rounded-lg px-6 py-3 text-sm font-medium transition ${
              undertone === "cool"
                ? "bg-blue-500/30 text-blue-300 ring-1 ring-blue-500/50"
                : "border border-charcoal-600 text-charcoal-400 hover:border-charcoal-500"
            }`}
          >
            Cool
          </button>
          <button
            onClick={() => setUndertone("warm")}
            className={`rounded-lg px-6 py-3 text-sm font-medium transition ${
              undertone === "warm"
                ? "bg-amber-500/30 text-amber-300 ring-1 ring-amber-500/50"
                : "border border-charcoal-600 text-charcoal-400 hover:border-charcoal-500"
            }`}
          >
            Warm
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {(undertone === "cool" ? COOL_COLORS : WARM_COLORS).map((color) => (
            <span
              key={color}
              className="rounded-full border border-charcoal-600 bg-charcoal-800/50 px-4 py-2 text-sm text-charcoal-200"
            >
              {color}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-white">
          Inspiration Wall
        </h2>
        <p className="mt-2 text-charcoal-400">Recent works from our stylists</p>
        <div className="mt-6 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {INSPIRATION_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="mb-4 break-inside-avoid overflow-hidden rounded-lg border border-charcoal-700/50"
            >
              <div className="relative w-full">
                <Image
                  src={src}
                  alt={`Inspiration ${i + 1}`}
                  width={400}
                  height={400}
                  className="h-auto w-full object-cover transition hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
