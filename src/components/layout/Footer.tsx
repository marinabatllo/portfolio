import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <p className="text-slate-900 font-bold text-lg">Marina Batlló Rius</p>
          <p className="text-slate-500 text-sm mt-1">
            Data Science Consultant · AI Specialist · Bioengineer
          </p>
        </div>

        <div className="flex space-x-6">
          <a
            href="mailto:marinabatllo7@gmail.com"
            className="text-slate-500 hover:text-slate-900 transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/marina-batlló-a25215173"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-slate-900 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://github.com" // Placeholder
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-slate-900 transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 text-center md:text-left">
        <p className="text-slate-400 text-xs">
          © {new Date().getFullYear()} Marina Batlló Rius. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
