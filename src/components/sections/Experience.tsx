"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Data Science Consultant",
    company: "Globalpraxis",
    location: "Barcelona, Spain",
    period: "March 2025 – Present",
    description: [
      "Driving digital transformation by translating complex data into clear root-to-market strategies for global clients such as Danone, Bimbo and Nestlé",
      "Designing scalable data architectures to support growth initiatives consumer sectors.",
      "Bridging the gap between technical data science teams and executive decision-makers."
    ]
  },
  {
    title: "Data Analyst",
    company: "VITALA",
    location: "Barcelona, Spain",
    period: "Feb 2023 – Present",
    description: [
      "Architected robust ETL pipelines and NoSQL databases to handle complex biological data.",
      "Developed predictive ML models for cancer biomarkers, directly impacting experimental throughput.",
      "Bridged the gap between wet-lab biology and data engineering, automating analysis to reduce processing time by 75%.",
      "Led cross-functional teams using Agile methodologies to accelerate research outcomes."
    ]
  },
  {
    title: "AI Developer",
    company: "Nerf, IMEC",
    location: "Leuven, Belgium",
    period: "Nov 2022 – Jun 2023",
    description: [
      "Engineered deep learning models to decode neural signals with 90% accuracy.",
      "Translated raw sensor data into actionable clinical insights through advanced statistical modeling.",
      "Built interactive dashboards to visualize research findings."
    ]
  },
  {
    title: "Computational Researcher",
    company: "UIC Barcelona",
    location: "Barcelona, Spain",
    period: "Jan 2021 – Feb 2023",
    description: [
      "Applied machine learning to large-scale health datasets to uncover patterns in food sector applications.",
      "Developed advanced visualizations in Power BI to communicate complex scientific findings.",
      "Deployed robust data pipelines using Docker, ensuring reproducibility and scalability."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle title="Experience" subtitle="My Career Path" />
        
        <p className="text-lg text-slate-600 mb-12 max-w-3xl">
          I’ve worked across research labs, biotech, and consulting—always using data & AI to turn complex challenges into solutions.
        </p>
        
        <div className="relative border-l-2 border-slate-200 ml-3 md:ml-6 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm" />
              
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                  <div className="flex items-center text-sm text-slate-500 bg-slate-50 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-4 h-4 mr-2" />
                    {exp.period}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 text-slate-600 text-sm">
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-medium">{exp.company}</span>
                  </div>
                  <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" />
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                    {exp.location}
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-600 leading-relaxed">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
