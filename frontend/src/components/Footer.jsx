import React from "react";
import { Linkedin, Github, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">blogbase</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover inspiring travel stories and adventures from around the
              world. Share your experiences and connect with fellow travelers.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/editor"
                  className="hover:text-white transition-colors"
                >
                  Create Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Connect With Me</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.linkedin.com/in/gobind-chaudhary/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <Linkedin size={20} />
                </div>
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a
                href="https://github.com/GobindChoudhary"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                  <Github size={20} />
                </div>
                <span className="text-sm font-medium">GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p className="flex items-center gap-1">
              Made with{" "}
              <Heart size={16} className="text-red-500 fill-red-500" /> by
              Gobind Chaudhary
            </p>
            <p>© {new Date().getFullYear()} blogbase. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
