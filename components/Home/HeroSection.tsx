"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, DollarSign, Target, TrendingUp } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white pt-20">
      {/* 1. Background Effects (Glows) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-150 h-150 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
        {/* 2. Social Proof Badge (Top) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 mb-8 backdrop-blur-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
          Managed over $2M in Ad Spend
        </motion.div>

        {/* 3. Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6"
        >
          Stop burning cash on <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-400">
            Broken Ads & Bad Data.
          </span>
        </motion.h1>

        {/* 4. Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10"
        >
          I implement server-side tracking (CAPI) and high-converting ad
          strategies to stabilize your ROAS and scale your revenue.
        </motion.p>

        {/* 5. CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center"
        >
          <Button
            asChild
            size="lg"
            className="h-14 px-8 text-lg bg-blue-600 hover:bg-blue-500 text-white border-0 shadow-lg shadow-blue-900/20"
          >
            <Link href="#book-call">
              Book Your Strategy Call <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 px-8 text-lg bg-transparent border-slate-700 text-white hover:bg-slate-800 hover:text-white"
          >
            <Link href="#work">See Results</Link>
          </Button>
        </motion.div>

        {/* 6. Floating Metric Cards (The "Visual" Element) 
            These act as decorations that prove competence */}

        {/* Card Left: ROAS */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 rounded-xl items-center gap-3 shadow-2xl"
        >
          <div className="p-3 bg-green-500/20 rounded-lg text-green-400">
            <TrendingUp size={24} />
          </div>
          <div className="text-left">
            <p className="text-xs text-slate-400 uppercase font-semibold">
              Average ROAS
            </p>
            <p className="text-xl font-bold text-white">4.5x</p>
          </div>
        </motion.div>

        {/* Card Right: Tracking */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="hidden lg:flex absolute right-0 top-1/3 bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 rounded-xl items-center gap-3 shadow-2xl"
        >
          <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
            <Target size={24} />
          </div>
          <div className="text-left">
            <p className="text-xs text-slate-400 uppercase font-semibold">
              Tracking Accuracy
            </p>
            <p className="text-xl font-bold text-white">99.8%</p>
          </div>
        </motion.div>

        {/* Card Bottom Right: Spend */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="hidden lg:flex absolute right-20 bottom-10 bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 rounded-xl items-center gap-3 shadow-2xl"
        >
          <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
            <DollarSign size={24} />
          </div>
          <div className="text-left">
            <p className="text-xs text-slate-400 uppercase font-semibold">
              Profitable Spend
            </p>
            <p className="text-xl font-bold text-white">$2M+</p>
          </div>
        </motion.div>
      </div>

      {/* 7. Bottom Gradient Fade to merge with next section */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-linear-to-t from-slate-950 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
