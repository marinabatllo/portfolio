"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { BookOpen, FileText } from "lucide-react";

export default function Publications() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle title="Publications" subtitle="Research & Writing" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-50 rounded-xl hidden sm:block">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                A DIY Bioreactor for in-situ Metabolic Tracking in 3D Cell Models via Hyperpolarized 13C NMR Spectroscopy
              </h3>
              <p className="text-slate-600 mb-4 italic">
                Mangas et al. (2024), Analytical Chemistry, Manuscript ID: ac-2024-04183c.R1.
              </p>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Published
                </span>
                <a 
                  href="https://pubs.acs.org/doi/10.1021/acs.analchem.4c04183" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 ml-4"
                >
                  <FileText className="w-4 h-4 mr-1" />
                  Read Paper
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
