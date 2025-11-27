"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: "rcc-nuclei-detection",
    title: "RCC Nuclei Detection with Deep Learning",
    description: "Comparing classical image processing and deep neural networks (U-Net, SegNet) to detect nuclei in kidney cancer histology. Achieved ~86% F1 score with SegNet + post-processing on a minimal dataset.",
    tags: ["Medical AI", "Deep Learning", "U-Net", "SegNet", "Computer Vision", "MATLAB"],
    links: { demo: "#", github: "#" },
    hasDetail: true
  },
  {
    id: "pharma-supply-chain",
    title: "Pharma Supply Chain Intelligence",
    description: "End-to-end data strategy and dashboarding solution to optimize pharmaceutical logistics, reducing waste and improving delivery efficiency.",
    tags: ["Strategy Analytics", "ETL", "Power BI", "Supply Chain"],
    links: { demo: "#", github: "#" },
    hasDetail: false
  },
  {
    id: "neural-signal-decoding",
    title: "Neural Signal Decoding System",
    description: "Deep learning architecture for decoding real-time neural signals to classify pain levels, bridging neuroscience and artificial intelligence.",
    tags: ["Neuroscience", "Deep Learning", "TensorFlow", "Signal Processing"],
    links: { demo: "#", github: "#" },
    hasDetail: false
  },
  {
    id: "strategic-growth-analytics",
    title: "Strategic Growth Analytics Suite",
    description: "Comprehensive business intelligence platform for a CPG client, identifying key growth opportunities through predictive modeling and customer segmentation.",
    tags: ["Business Intelligence", "Predictive Modeling", "R", "Tableau"],
    links: { demo: "#", github: "#" },
    hasDetail: false
  },
  {
    id: "bio-printing-control",
    title: "Bio-Printing Control Interface",
    description: "Human-centered software interface for controlling 3D bioprinters, enabling precise deposition of cell-laden hydrogels with intuitive controls.",
    tags: ["HCI", "Bioengineering", "Hardware Integration", "Python"],
    links: { demo: "#", github: "#" },
    hasDetail: false
  },
  {
    id: "global-health-viz",
    title: "Global Health Data Visualization",
    description: "Interactive data storytelling project that visualizes complex global health trends, making epidemiological data accessible to non-technical audiences.",
    tags: ["Data Storytelling", "D3.js", "Public Health", "Visualization"],
    links: { demo: "#", github: "#" },
    hasDetail: false
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle title="Projects" subtitle="Selected Work" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Clickable Area Wrapper */}
              {project.hasDetail ? (
                <Link href={`/projects/${project.id}`} className="flex-1 flex flex-col">
                  <ProjectCardContent project={project} />
                </Link>
              ) : (
                <div className="flex-1 flex flex-col">
                  <ProjectCardContent project={project} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCardContent({ project }: { project: any }) {
  return (
    <>
      {/* Placeholder Image Area */}
      <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 group-hover:from-blue-50 group-hover:to-indigo-50 transition-colors flex items-center justify-center">
        <span className="text-4xl opacity-20">🚀</span>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-1">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string, i: number) => (
            <span key={i} className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          <div className="flex items-center gap-4">
            <a 
              href={project.links.github} 
              className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4 mr-2" />
              Code
            </a>
            {/* Only show demo link if not detail page link, or keep both? Keeping simple for now */}
          </div>
          
          {project.hasDetail && (
            <span className="flex items-center text-sm font-medium text-blue-600 group-hover:translate-x-1 transition-transform">
              View Case Study
              <ArrowRight className="w-4 h-4 ml-1" />
            </span>
          )}
        </div>
      </div>
    </>
  );
}

