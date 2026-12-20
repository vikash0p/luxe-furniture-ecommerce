"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaShippingFast,
  FaDollarSign,
  FaStar,
  FaHeadset,
} from "react-icons/fa";

const supportData = [
  {
    id: 1,
    title: "Free Delivery",
    description:
      "Enjoy free worldwide delivery on all orders with no hidden fees.",
    icon: <FaShippingFast className="text-3xl text-primary" />,
  },
  {
    id: 2,
    title: "Cashback",
    description:
      "Get cashback offers on select products, saving money with every purchase.",
    icon: <FaDollarSign className="text-3xl text-emerald-600" />,
  },
  {
    id: 3,
    title: "Premier Quality",
    description:
      "Experience top-tier craftsmanship and durable materials for long-lasting satisfaction.",
    icon: <FaStar className="text-3xl text-amber-500" />,
  },
  {
    id: 4,
    title: "24/7 Support",
    description:
      "Round-the-clock customer service available to assist with any concerns.",
    icon: <FaHeadset className="text-3xl text-sky-600" />,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Support = () => {
  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center tracking-tight text-slate-950 mb-10">
          Why Shop With Us?
        </h2>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          initial="hidden"
          animate="visible"
          viewport={{ once: true }}
        >
          {supportData.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white p-6 rounded-2xl border border-slate-200/80 text-left hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,.08)] transition-all duration-300"
              tabIndex={0}
              role="article"
              aria-label={item.title}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50">{item.icon}</div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-base">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Support;
