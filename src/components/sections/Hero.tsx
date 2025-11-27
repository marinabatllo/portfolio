"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import DnaDataAnimation from "@/components/ui/DnaDataAnimation";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden relative bg-slate-50">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-indigo-100/50 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
              Data Science Consultant · AI Specialist · Bioengineer
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Bridging Biological Complexity and <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Business Strategy
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              I transform complex data into actionable intelligence—from neural signals in the lab to strategic growth in the boardroom.
            </p>
            
            <ul className="space-y-2 mb-10 text-slate-500">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                Healthcare AI & Bioengineering Expertise
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                Data Science & Machine Learning Engineering
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                Strategic Consulting & Business Impact
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                Human-Centered Design (HCI)
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-slate-900 rounded-full hover:bg-slate-800 transition-all hover:scale-105 active:scale-95"
              >
                View my work
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a 
                href="/cv.pdf"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-all hover:scale-105 active:scale-95"
              >
                Download CV
                <Download className="ml-2 h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Visual/Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex justify-center md:justify-end relative h-[600px] w-full max-w-[600px]"
          >
            <div className="absolute inset-0 flex items-center justify-center rotate-[30deg] opacity-90 scale-125">
              <DnaDataAnimation />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
