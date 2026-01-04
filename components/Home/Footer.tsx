"use client";

import { Button } from "@/components/ui/button";
import { ArrowUp, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-slate-400 border-t border-slate-800 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-blue-900/10 blur-[100px] pointer-events-none"></div>

      <div className="container px-4 md:px-6 mx-auto py-12 md:py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Status */}
          <div className="col-span-1 md:col-span-2">
            <Link
              href="/"
              className="text-2xl font-bold text-white tracking-tight mb-4 block"
            >
              John Doe<span className="text-blue-500">.</span>
            </Link>
            <p className="mb-6 text-slate-500 max-w-sm">
              Helping scaling brands fix their tracking, lower their CPA, and
              scale profitably with data-driven Meta Ads.
            </p>

            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-medium text-green-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Accepting 2 new clients for February
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="#about"
                  className="hover:text-blue-400 transition-colors"
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  href="#work"
                  className="hover:text-blue-400 transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="hover:text-blue-400 transition-colors"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="#book-call"
                  className="hover:text-blue-400 transition-colors"
                >
                  Book a Call
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <h4 className="font-semibold text-white mb-6">Connect</h4>
            <div className="flex gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-slate-800 hover:text-white rounded-full"
              >
                <Linkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-slate-800 hover:text-white rounded-full"
              >
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-slate-800 hover:text-white rounded-full"
              >
                <Mail className="w-5 h-5" />
                <span className="sr-only">Email</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600 text-center md:text-left">
            © {new Date().getFullYear()} John Doe Ads. All rights reserved.
          </p>

          {/* Legal Links (Important for Ad Specialists) */}
          <div className="flex gap-6 text-xs text-slate-600">
            <Link href="#" className="hover:text-slate-400">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-slate-400">
              Terms of Service
            </Link>
          </div>

          {/* Scroll to Top Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-slate-500 hover:text-white hover:bg-slate-900 gap-2"
          >
            Back to Top <ArrowUp className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
