"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: ["Predictive Modeling", "Deep Learning", "Signal Processing", "TensorFlow", "PyTorch", "Scikit-learn"]
  },
  {
    title: "Data Engineering & Architecture",
    skills: ["Scalable Pipelines", "ETL", "SQL", "NoSQL (MongoDB)", "Docker", "Apache Airflow"]
  },
  {
    title: "Healthcare & Scientific Data",
    skills: ["Bio-Data Analysis", "Lab Automation", "Pharma Analytics", "Medical Imaging", "Biomarkers"]
  },
  {
    title: "Strategy & Analytics",
    skills: ["Business Intelligence", "Digital Transformation", "Growth Strategy", "Data Storytelling", "KPI Definition"]
  },
  {
    title: "Human-Centered Design (HCI)",
    skills: ["User Research", "Interaction Design", "Usability Testing", "Prototyping", "Accessibility"]
  },
  {
    title: "Programming & Tools",
    skills: ["Python", "R", "Matlab", "JavaScript/TypeScript", "Power BI", "Tableau", "Git"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle title="Skills" subtitle="Technical Expertise" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all hover:-translate-y-1"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 text-sm font-medium text-slate-600 bg-slate-50 rounded-lg border border-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
