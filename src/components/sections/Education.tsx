"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "MSc in Human Computer Interaction",
    school: "Utrecht University",
    period: "Sep 2021 – Jun 2023",
    details: [
      "Graduated with honours in Advanced Psychology and Recommender Systems.",
      "Scholarship for academic success, top 3 of the class."
    ]
  },
  {
    degree: "Bioengineering",
    school: "International University of Catalonia",
    period: "Sep 2017 – Jun 2021",
    details: [
      "Graduated with honours in Programming, Ethics, 3D printing and Bioprinting, Business and Society, and Biomaterials."
    ]
  },
  {
    degree: "Bachelor in History, Art History and Geography",
    school: "Universitat Oberta de Catalunya (UOC)",
    period: "Sep 2023 – Present",
    details: [
      "Pursuing deep interest in humanities and cultural evolution alongside professional career.",
      "Focus on historical analysis and geographical context."
    ]
  }
];

export default function Education() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle title="Education" subtitle="Academic Background" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-100">
                  {edu.period}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">{edu.degree}</h3>
              <p className="text-blue-600 font-medium mb-6">{edu.school}</p>
              
              <ul className="space-y-3">
                {edu.details.map((detail, i) => (
                  <li key={i} className="flex items-start text-slate-600 text-sm leading-relaxed">
                    <Award className="w-4 h-4 mr-3 mt-1 text-amber-500 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
