import { Code, Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="px-6 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Code className="w-4 h-4" />
            <span>Developed by <span className="font-semibold text-slate-700">Sanka Akash</span></span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">AI Engineer | Full-Stack Developer</span>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="mailto:ursakash9@gmail.com"
              className="text-gray-500 hover:text-blue-600 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="tel:+919391352606"
              className="text-gray-500 hover:text-blue-600 transition-colors"
              title="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/SANKAAKASH"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/sanka-akash"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div className="mt-3 text-center md:text-left">
          <p className="text-xs text-gray-500">
            Production-ready fullstack demonstrating real-world healthcare workflows, scalability, and enterprise-grade UI design.
          </p>
        </div>
      </div>
    </footer>
  );
}

