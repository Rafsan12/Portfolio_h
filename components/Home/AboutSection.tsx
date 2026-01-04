/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion } from "framer-motion";
import { Award, Code2, LineChart } from "lucide-react";

const features = [
  {
    icon: <Code2 className="w-5 h-5 text-blue-400" />,
    title: "Technical Tracking",
    description: "I code the conversion API (CAPI) and GTM setups manually.",
  },
  {
    icon: <LineChart className="w-5 h-5 text-green-400" />,
    title: "Data-Driven Scaling",
    description: "No guessing. I scale campaigns based on ROAS and MER.",
  },
  {
    icon: <Award className="w-5 h-5 text-purple-400" />,
    title: "Meta Certified",
    description: "Official Meta Media Buying Professional certification.",
  },
];

const AboutSection = () => {
  return (
    // CHANGED: Background is now slate-900 (Dark) to match the hero vibe
    <section
      id="about"
      className="relative py-20 md:py-32 bg-slate-900 overflow-hidden"
    >
      {/* 1. Gradient Transition from Hero */}
      {/* This creates a smooth fade from the Hero's slate-950 to this section's slate-900 */}
      <div className="absolute top-0 left-0 w-full h-24 bg-linear-to-b from-slate-950 to-slate-900 z-10"></div>

      <div className="container relative z-20 px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- Left Side: The Image --- */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Decorative Glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-500/20 blur-3xl rounded-full -z-10"></div>

            <div className="relative z-10 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl aspect-4/5 lg:aspect-square">
              {/* Placeholder for Client Image */}
              <div className="w-full h-full bg-slate-800 relative">
                {/* <Image src="/your-client.jpg" fill className="object-cover" alt="Profile" /> */}
                <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                  [Client Photo]
                </div>
              </div>
            </div>

            {/* Experience Badge - Dark Mode Version */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 md:bottom-10 md:-right-10 bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-xl z-20 flex items-center gap-4"
            >
              <div className="bg-blue-500/10 p-3 rounded-full text-blue-400 font-bold text-xl">
                4+
              </div>
              <div className="text-sm">
                <p className="font-bold text-slate-200">Years Experience</p>
                <p className="text-slate-400">$2M+ Ad Spend</p>
              </div>
            </motion.div>
          </motion.div>

          {/* --- Right Side: The Copy --- */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
              About Me
            </h2>

            {/* CHANGED: Text colors to white/slate-300 */}
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              I bridge the gap between{" "}
              <span className="text-blue-400">creative ideas</span> and{" "}
              <span className="text-purple-400">hard data</span>.
            </h3>

            <div className="space-y-4 text-slate-400 text-lg mb-8">
              <p>
                Most media buyers just launch ads and hope for the best. I don't
                operate on hope.
              </p>
              <p>
                With a background in technical tracking (GTM, GA4) and
                server-side tracking, I ensure every dollar you spend is
                accounted for.
              </p>
            </div>

            {/* Feature List - Dark Mode Cards */}
            <div className="grid gap-6">
              {features.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-colors"
                >
                  <div className="bg-slate-900 p-2 rounded-full shadow-sm border border-slate-700">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Signature */}
            <div className="mt-10 pt-6 border-t border-slate-800 flex items-center gap-4">
              <p className="font-handwriting text-2xl text-slate-500 rotate-[-5deg]">
                John Doe
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
