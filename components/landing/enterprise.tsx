"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  "No Ads",
  "500 Favorites Per Platform",
  "Top 5000 Lists",
  "100 YT Report Cards/mo",
  "Up to 365 days of Table Data",
  "Weekly & Daily Charts",
  "15% Discount on Custom Reports",
  "50 FREE Business API Credits/mo",
];

export default function LandingEnterprise() {
  return (
      <section id="enterprise" className="py-24 px-6">
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="h-[90vh] flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        {/* Background animation */}
       <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 0.3 }}
  transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
  className="absolute inset-0 bg-gradient-to-r from-[#FF7F50] via-[#A9A9A9] to-[#1A1A1A] blur-3xl"
/>


        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold relative z-10"
        >
          Enterprise Solutions for Growing Businesses
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 text-lg md:text-xl max-w-2xl relative z-10"
        >
          Unlock the full power of analytics, reports, and data insights tailored
          for your enterprise needs.
        </motion.p>
<Link href="#enterpriseplan" scroll={true}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="mt-8 px-8 py-3 rounded-2xl bg-[#00AEEF] text-white font-semibold shadow-lg relative z-10"
        >
          Get Started
        </motion.button>
        </Link>
      </section>

      {/* Pricing + Features */}
      <section  id="enterpriseplan" className="bg-white text-gray-900 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Enterprise Plan
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Platinum –{" "}
            <span className="text-[#00AEEF] font-semibold">$120/mo</span> or{" "}
            <span className="text-[#00AEEF] font-semibold">$1,439.99/yr</span>
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <p className="text-gray-800 font-medium">{feature}</p>
              </motion.div>
            ))}
          </div>

          <button className="mt-12 px-8 py-3 rounded-2xl bg-[#00AEEF] text-white font-semibold shadow-lg">
            Choose Plan
          </button>
        </div>
      </section>
    </div>
    </section>
  );
}
