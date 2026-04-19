"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold max-w-3xl"
      >
        Stop guessing. Start running systems for your life.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-6 text-lg text-gray-500 max-w-xl"
      >
        Notion-based operating systems for attraction, beauty, learning,
        security, and productivity.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex gap-4"
      >
        <button className="px-6 py-3 bg-black text-white rounded-xl">
          Explore Systems
        </button>
        <button className="px-6 py-3 border rounded-xl">
          See how it works
        </button>
      </motion.div>

    </section>
  );
}