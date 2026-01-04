/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, MessageSquare, Star } from "lucide-react";

// 1. The Data (10 Reviews mixed styles)
const reviews = [
  {
    type: "slack",
    name: "Alex (CEO)",
    time: "10:42 AM",
    text: "Just checked the dashboard. @John whatever you did with the CAPI setup worked perfectly. Attribution is finally matching Shopify.",
  },
  {
    type: "email",
    subject: "Retargeting ROI",
    name: "Sarah Jenkins",
    text: "Honestly the best freelancer we've hired this year. He found wasted spend in our retargeting campaigns that saved us $2k/month immediately.",
  },
  {
    type: "linkedin",
    name: "Mark D.",
    role: "Founder @ TechFlow",
    text: "Stop looking and just hire him. The audit alone was worth the price. A true professional.",
  },
  {
    type: "slack",
    name: "Elena (CMO)",
    time: "2:15 PM",
    text: "ROAS is up to 4.5x on the new creative testing campaign. Let's scale the budget by 20% tomorrow.",
  },
  {
    type: "email",
    subject: "Project Update",
    name: "David Chen",
    text: "I appreciate the transparency in your reporting. It's rare to find a media buyer who actually understands the technical side of GTM.",
  },
  {
    type: "slack",
    name: "Mike (Agency Owner)",
    time: "9:30 AM",
    text: "@John Thanks for fixing the pixel firing issue. Client is super happy.",
  },
  {
    type: "linkedin",
    name: "Jessica L.",
    role: "Ecom Manager",
    text: "He doesn't just run ads, he acts like a partner. Highly recommended for any scaling brand.",
  },
  {
    type: "email",
    subject: "Feedback",
    name: "Tom Wilson",
    text: "Great work on the Q4 strategy. We crushed our revenue targets.",
  },
  {
    type: "slack",
    name: "Growth Team",
    time: "11:20 AM",
    text: "Leads are coming in at under $15 CPL. This is our best month yet.",
  },
  {
    type: "linkedin",
    name: "Amanda B.",
    role: "Director",
    text: "Incredible attention to detail. The new tracking setup is flawless.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-slate-900 overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- LEFT SIDE: Sticky Header --- */}
          <div className="text-left h-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-4">
                Client Feedback
              </h2>
              <h3 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Don't just take <br />
                <span className="text-slate-500">my word for it.</span>
              </h3>
              <p className="text-lg text-slate-400 mb-8 max-w-md">
                See what happens when you combine technical tracking expertise
                with creative ad strategy.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 border-t border-slate-800 pt-8 max-w-sm">
                <div>
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="text-sm text-slate-500">Job Success Score</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">$2M+</p>
                  <p className="text-sm text-slate-500">Ad Spend Managed</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- RIGHT SIDE: Infinite Vertical Scroll --- */}
          {/* We set a fixed height (e.g., h-[600px]) to contain the scroll */}
          <div className="relative h-150 w-full overflow-hidden mask-gradient">
            {/* Top/Bottom Fade Masks (CSS) */}
            <div className="absolute inset-0 z-20 pointer-events-none bg-linear-to-b from-slate-900 via-transparent to-slate-900"></div>

            {/* The Moving Column */}
            <motion.div
              // We move from 0% to -50% because we duplicated the list.
              // Once it hits -50%, it snaps back to 0% instantly (seamless loop).
              animate={{ y: ["0%", "-50%"] }}
              transition={{
                duration: 40, // Adjust speed: Higher = Slower
                ease: "linear",
                repeat: Infinity,
              }}
              // Pause on hover so people can read
              whileHover={{ animationPlayState: "paused" }}
              className="flex flex-col gap-6"
            >
              {/* Render the list TWICE to create the infinite loop effect */}
              {[...reviews, ...reviews].map((item, index) => (
                <ReviewCard key={index} item={item} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Sub-Component: The Individual Card Design ---
// This handles the logic for different styles (Slack vs Email vs LinkedIn)
const ReviewCard = ({ item }: { item: any }) => {
  // 1. SLACK STYLE
  if (item.type === "slack") {
    return (
      <div className="bg-[#1A1D21] border border-slate-700 p-5 rounded-r-2xl rounded-bl-2xl rounded-tl-sm shadow-xl relative mx-4">
        <div className="absolute -left-2 -top-2 bg-[#4A154B] p-1.5 rounded-lg border border-slate-700 shadow-sm text-white z-10">
          <MessageSquare size={14} />
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="font-bold text-slate-200 text-sm">{item.name}</div>
          <div className="text-xs text-slate-500">{item.time}</div>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">{item.text}</p>
      </div>
    );
  }

  // 2. EMAIL STYLE
  if (item.type === "email") {
    return (
      <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl shadow-xl relative mx-4">
        <div className="absolute -left-2 -top-2 bg-blue-600 p-1.5 rounded-lg border border-slate-700 shadow-sm text-white z-10">
          <Mail size={14} />
        </div>
        <div className="flex justify-between items-start mb-3">
          <div>
            <div className="font-bold text-white text-sm">{item.subject}</div>
            <div className="text-xs text-slate-400">From: {item.name}</div>
          </div>
          <div className="flex gap-0.5 text-yellow-500">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={10} fill="currentColor" />
            ))}
          </div>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">"{item.text}"</p>
      </div>
    );
  }

  // 3. LINKEDIN/DEFAULT STYLE
  return (
    <div className="bg-[#f3f6f8] text-slate-800 border border-slate-200 p-5 rounded-xl shadow-xl relative mx-4">
      <div className="absolute -left-2 -top-2 bg-[#0077b5] p-1.5 rounded-lg border border-white shadow-sm text-white z-10">
        <Linkedin size={14} />
      </div>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-xs font-bold">
          {item.name[0]}
        </div>
        <div>
          <div className="font-bold text-sm">{item.name}</div>
          <div className="text-xs text-slate-500">{item.role}</div>
        </div>
      </div>
      <p className="text-slate-700 text-sm leading-relaxed">{item.text}</p>
    </div>
  );
};

export default TestimonialsSection;
