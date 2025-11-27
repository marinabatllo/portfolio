"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { Brain, Database, HeartPulse, Users } from "lucide-react";

const themes = [
  {
    icon: <HeartPulse className="w-6 h-6 text-rose-500" />,
    title: "Healthcare & Bioengineering",
    description: "Deep domain expertise in biological systems and medical data."
  },
  {
    icon: <Brain className="w-6 h-6 text-indigo-500" />,
    title: "Applied AI & Data Engineering",
    description: "Building robust models and pipelines to solve complex problems."
  },
  {
    icon: <Database className="w-6 h-6 text-emerald-500" />,
    title: "Strategy & Transformation",
    description: "Translating technical insights into business value and growth."
  },
  {
    icon: <Users className="w-6 h-6 text-blue-500" />,
    title: "Human-Centered Problem Solving",
    description: "Ensuring solutions are intuitive, ethical, and user-focused."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          <div className="flex-1">
            <SectionTitle title="About Me" subtitle="My Background" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="prose prose-lg text-slate-600 leading-relaxed"
            >
              <p className="mb-6">
                My career is built on a single premise: <strong>complex systems require intelligent solutions.</strong> Starting in <strong>Bioengineering</strong>, I learned to decode the most intricate system of all—the human body. This scientific rigor led me to <strong>Artificial Intelligence</strong>, where I built models to interpret neural signals and predict biological outcomes.
              </p>
              <p className="mb-6">
                But algorithms alone don&apos;t solve problems; strategy does. Today, as a <strong>Data Science Consultant</strong>, I bridge the gap between technical possibility and business reality. I don&apos;t just build models—I design end-to-end data architectures that drive digital transformation in healthcare, pharma, and consumer industries.
              </p>
              <p>
                With an MSc in <strong>Human-Computer Interaction</strong>, I ensure that every solution is not only technically robust but also intuitive and user-centric. I am the translator between the data lab and the boardroom.
              </p>
            </motion.div>
          </div>

          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {themes.map((theme, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="mb-4 p-3 bg-white rounded-xl inline-block shadow-sm">
                    {theme.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{theme.title}</h3>
                  <p className="text-sm text-slate-600">{theme.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
