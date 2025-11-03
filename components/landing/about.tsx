"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Share2, Brain, Shield } from "lucide-react";

export default function LandingAbout() {
  const features = [
    {
      icon: Share2,
      title: "Connect All Platforms",
      description:
        "Manage Instagram, Facebook, LinkedIn, Twitter, TikTok in one place without juggling multiple apps.",
    },
    {
      icon: Brain,
      title: "Smart AI Insights",
      description:
        "AI learns your brand style, voice, and audience to provide smart recommendations.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "Your data is safe with end-to-end encryption and trusted cloud infrastructure.",
    },
  ];

  return (
    <main className="min-h-screen bg-background-subtle">
      {/* Hero Section */}
      <section id="about" className="relative h-[70vh] flex flex-col justify-center items-center text-center px-6 bg-gradient-to-r from-[#FF7F50] via-[#A9A9A9] to-[#1A1A1A] text-white overflow-hidden">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          About SocialGenius
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="max-w-2xl text-lg md:text-xl"
        >
          SocialGenius brings all your social media platforms together in one
          place. Post, schedule, and analyze across channels effortlessly.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-3 rounded-2xl bg-[#FF7F50] font-semibold shadow-lg"
        >
          <Link href="/sign-up">Get Started</Link>
        </motion.button>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
        <p className="text-black-500 max-w-3xl mx-auto text-lg md:text-xl">
          Our mission is to simplify social media management for individuals
          and teams. SocialGenius provides a single dashboard to post,
          schedule, and analyze all social media platforms efficiently and
          intelligently.
        </p>
      </section>

      {/* Features Section */}
      
    </main>
  );
}
