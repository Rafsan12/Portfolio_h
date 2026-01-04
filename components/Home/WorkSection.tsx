"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import Link from "next/link";

// Dummy Data - Replace with real client wins
const caseStudies = [
  {
    category: "E-Commerce Fashion",
    title: "Scaling to $50k/mo with CAPI",
    description:
      "Fixed iOS tracking issues using Server-Side tracking, allowing us to scale ad spend profitably.",
    stats: [
      { label: "ROAS", value: "4.2x", color: "text-green-400" },
      { label: "Revenue", value: "+150%", color: "text-blue-400" },
    ],
    tags: ["Facebook Ads", "CAPI Setup", "Scale"],
  },
  {
    category: "SaaS Lead Gen",
    title: "Reducing Cost Per Lead by 40%",
    description:
      "Restructured the entire campaign architecture and implemented better creative testing frameworks.",
    stats: [
      { label: "CPL", value: "-40%", color: "text-green-400" },
      { label: "Leads", value: "500+", color: "text-purple-400" },
    ],
    tags: ["Lead Gen", "Creative Strategy"],
  },
  {
    category: "High Ticket Coaching",
    title: "From Negative ROI to 3x ROAS",
    description:
      "Identified wasted spend on broad audiences and retargeting errors. Launched a new funnel.",
    stats: [
      { label: "ROAS", value: "3.1x", color: "text-green-400" },
      { label: "Spend", value: "$15k", color: "text-slate-300" },
    ],
    tags: ["Consulting", "Funnel Fix"],
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="py-24 bg-slate-950 text-slate-200">
      <div className="container px-4 md:px-6 mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-2">
              Case Studies
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Real businesses.
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-400">
                Real revenue growth.
              </span>
            </h3>
          </div>
          <Button
            asChild
            variant="outline"
            className="hidden md:flex border-slate-700 hover:bg-slate-800 text-slate-300"
          >
            <Link href="#contact">
              Start Your Project <ArrowUpRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Grid of Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative flex flex-col justify-between bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-600 transition-all hover:bg-slate-900"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />

              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-800 rounded-lg text-blue-400 group-hover:text-blue-300 transition-colors">
                    <BarChart3 size={24} />
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-slate-800 text-slate-400 hover:bg-slate-700"
                  >
                    {study.category}
                  </Badge>
                </div>

                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {study.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {study.description}
                </p>
              </div>

              {/* Stats Row */}
              <div className="mt-auto pt-6 border-t border-slate-800 grid grid-cols-2 gap-4">
                {study.stats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                      {stat.label}
                    </p>
                    <p className={`text-2xl font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile-only Button */}
        <div className="mt-12 text-center md:hidden">
          <Button
            asChild
            size="lg"
            className="w-full bg-blue-600 hover:bg-blue-500"
          >
            <Link href="#contact">Start Your Project</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
