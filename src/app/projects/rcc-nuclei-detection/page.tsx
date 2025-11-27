"use client";

import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, CheckCircle2, Layers, Brain, BarChart3, Database } from "lucide-react";
import Link from "next/link";

export default function RCCNucleiDetection() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6">
          <Link 
            href="/#projects" 
            className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {["Medical AI", "Deep Learning", "Computer Vision", "MATLAB"].map((tag, i) => (
                <span key={i} className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  {tag}
                </span>
              ))}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Automated Nuclei Detection in Renal Cell Carcinoma
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
              A comparative study leveraging Deep Learning architectures (U-Net, SegNet) to outperform classical image processing techniques in identifying cancer cell nuclei from histology slides.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Stats / Highlights */}
      <section className="py-12 border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "F1 Score", value: "~86%", icon: BarChart3 },
              { label: "Architecture", value: "SegNet & U-Net", icon: Brain },
              { label: "Technique", value: "Semantic Segmentation", icon: Layers },
              { label: "Data Strategy", value: "Heavy Augmentation", icon: Database },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-2 text-slate-400 mb-2">
                  <stat.icon className="w-4 h-4" />
                  <span className="text-sm font-medium uppercase tracking-wider">{stat.label}</span>
                </div>
                <span className="text-2xl md:text-3xl font-bold text-slate-900">{stat.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Sidebar / Table of Contents (Sticky) */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="sticky top-32 space-y-1">
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Contents</p>
                {["Overview", "The Challenge", "Methodology", "Results", "Conclusion"].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="block text-slate-600 hover:text-blue-600 py-2 text-sm transition-colors border-l-2 border-transparent hover:border-blue-600 pl-4"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* Article Content */}
            <div className="lg:col-span-9 space-y-16">
              
              {/* Overview */}
              <div id="overview" className="scroll-mt-32">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Project Overview</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Renal Cell Carcinoma (RCC) is the most common type of kidney cancer. Accurate grading of RCC often relies on the assessment of cell nuclei characteristics (size, shape, texture). Traditionally, this is a manual, labor-intensive process performed by pathologists, which is subject to inter-observer variability.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  This project aimed to automate the detection and segmentation of nuclei in H&E stained histology images. We compared <strong>Classical Image Processing</strong> techniques against modern <strong>Deep Learning</strong> approaches (U-Net and SegNet) to determine the most effective method for this specific biomedical application, especially under constraints of limited training data.
                </p>
              </div>

              {/* The Challenge */}
              <div id="the-challenge" className="scroll-mt-32">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">The Challenge</h2>
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <ul className="space-y-4">
                    {[
                      "Overlapping Nuclei: Cells often cluster together, making it hard to distinguish individual boundaries.",
                      "Stain Variability: H&E staining intensity varies across slides, affecting color-based segmentation.",
                      "Limited Data: Medical datasets are often small and expensive to annotate.",
                      "Class Imbalance: Nuclei occupy a small fraction of the total image area compared to background/cytoplasm."
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 min-w-5 min-h-5 rounded-full bg-red-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-red-500" />
                        </div>
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Methodology */}
              <div id="methodology" className="scroll-mt-32">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Methodology</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">1. Classical Image Processing</h3>
                    <p className="text-slate-600 leading-relaxed mb-4">
                      We established a baseline using traditional computer vision techniques in MATLAB:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                      <li><strong>Color Deconvolution:</strong> Separating the Hematoxylin (purple, nuclei) channel from Eosin (pink, cytoplasm).</li>
                      <li><strong>Morphological Operations:</strong> Opening and closing to remove noise and smooth boundaries.</li>
                      <li><strong>Watershed Algorithm:</strong> Applied to separate touching/overlapping nuclei based on intensity gradients.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">2. Deep Learning Architectures</h3>
                    <p className="text-slate-600 leading-relaxed mb-4">
                      We implemented and trained two semantic segmentation networks:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 border border-slate-200 rounded-xl">
                        <h4 className="font-bold text-slate-900 mb-2">U-Net</h4>
                        <p className="text-sm text-slate-600">
                          Standard biomedical segmentation architecture. Uses skip connections to concatenate high-resolution features from the encoder to the decoder, preserving spatial details.
                        </p>
                      </div>
                      <div className="p-6 border border-slate-200 rounded-xl">
                        <h4 className="font-bold text-slate-900 mb-2">SegNet</h4>
                        <p className="text-sm text-slate-600">
                          Encoder-decoder network that stores pooling indices instead of full feature maps. This reduces memory usage and improves boundary delineation efficiency.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">3. Data Strategy</h3>
                    <p className="text-slate-600 leading-relaxed">
                      To combat the small dataset size, we employed aggressive <strong>Data Augmentation</strong>. We generated synthetic training examples via random rotations, flips, and elastic deformations to teach the network invariance to orientation and shape variations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div id="results" className="scroll-mt-32">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Results & Performance</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  The Deep Learning models significantly outperformed the classical approach. While the classical method struggled with complex clusters, the CNNs learned to generalize better.
                </p>

                <div className="overflow-hidden rounded-xl border border-slate-200 mb-8">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-900 font-semibold">
                      <tr>
                        <th className="p-4">Method</th>
                        <th className="p-4">Precision</th>
                        <th className="p-4">Recall</th>
                        <th className="p-4">F1 Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      <tr>
                        <td className="p-4 font-medium">Classical (Watershed)</td>
                        <td className="p-4">0.72</td>
                        <td className="p-4">0.68</td>
                        <td className="p-4">0.70</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-medium">U-Net</td>
                        <td className="p-4">0.81</td>
                        <td className="p-4">0.83</td>
                        <td className="p-4">0.82</td>
                      </tr>
                      <tr className="bg-blue-50/50">
                        <td className="p-4 font-medium text-blue-700">SegNet + Post-proc</td>
                        <td className="p-4 text-blue-700">0.85</td>
                        <td className="p-4 text-blue-700">0.87</td>
                        <td className="p-4 text-blue-700 font-bold">0.86</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-900 text-slate-300 p-6 rounded-xl">
                  <p className="italic">
                    "SegNet demonstrated slightly better boundary adherence in this specific dataset, likely due to the efficiency of pooling indices for this texture of histology. Post-processing the probability maps with morphological opening further removed small artifacts."
                  </p>
                </div>
              </div>

              {/* Conclusion */}
              <div id="conclusion" className="scroll-mt-32">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Conclusion</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  This project highlighted the power of Deep Learning in biomedical image analysis. Even with a limited dataset, a well-tuned CNN with proper augmentation can surpass sophisticated classical algorithms.
                </p>
                <div className="flex flex-col gap-4">
                  <h3 className="font-semibold text-slate-900">Key Takeaways:</h3>
                  <ul className="space-y-2">
                    {[
                      "Data Augmentation is non-negotiable for medical imaging tasks with small N.",
                      "Classical methods are good baselines but brittle to variation.",
                      "SegNet offered a good balance of performance and computational efficiency."
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-600">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
