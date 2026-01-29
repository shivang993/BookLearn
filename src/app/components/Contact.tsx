"use client";

import { Mail, Linkedin, Github, Facebook } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-zinc-950 px-6 py-24 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl text-white mb-6">
            Let's <span className="text-blue-500">Work</span> Together
          </h2>

          <p className="text-gray-400 text-xl mb-12">
            I'm always interested in hearing about new projects and opportunities.
          </p>

          <a
            href="mailto:alex.morgan@example.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-lg text-lg mb-16"
          >
            <Mail size={24} />
            Get In Touch
          </a>

          <div className="flex justify-center gap-6 mb-16">
            <a
              href="https://www.linkedin.com/in/shivang-nagpure-043309277/"
              className="p-4 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} className="text-gray-400 hover:text-white" />
            </a>

            <a
              href="https://github.com/shivang993"
              className="p-4 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="GitHub"
            >
              <Github size={24} className="text-gray-400 hover:text-white" />
            </a>

            <a
              href="https://www.facebook.com/"
              className="p-4 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={24} className="text-gray-400 hover:text-white" />
            </a>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-gray-500">
              © 2026 Alex Morgan. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
