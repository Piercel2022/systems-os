
"use client";
import { systems } from "../data/systems";


import { motion } from "framer-motion";
interface ProductCardProps {
  title: string;
  description: string;
}

export default function ProductCard({ title, description }: ProductCardProps) {
  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center">
        Ready-to-use Operating Systems
      </h2>

       <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-6 border rounded-xl bg-white"
    >
      <h3 className="font-bold">{title}</h3>
      <p className="text-sm text-gray-500 mt-2">{description}</p>

      <button className="mt-4 text-sm underline">
        View system
      </button>
    </motion.div>
    </section>
  );
}