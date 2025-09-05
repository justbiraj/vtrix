'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Why Us', id: 'why-choose-us' },
    { label: 'Contact', id: 'contact' },
  ];

  const services = [
    'Automation Solutions',
    'Computer Vision',
    'Web Design',
    'LLMS Agentic AI',
  ];

  return (
    <footer className="relative bg-card border-t border-neon-blue/20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-card to-card opacity-90" />

      <div className="relative z-10">
        {/* Main footer content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-neon-blue to-neon-teal rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-background">VN</span>
                </div>
                <span className="text-xl font-bold neon-blue text-glow-blue">
                  Vayutrix NovaTech
                </span>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Empowering innovation with AI, automation, and vision.
                We transform businesses through cutting-edge technology solutions.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="border-neon-blue hover:bg-neon-blue/20">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-neon-teal hover:bg-neon-teal/20">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-neon-violet hover:bg-neon-violet/20">
                  <Github className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 neon-teal">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-muted-foreground hover:text-neon-teal transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 neon-violet">Our Services</h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <span className="text-muted-foreground hover:text-neon-violet transition-colors duration-200 cursor-pointer">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 neon-blue">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 neon-teal mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="text-sm">contact@vayutrixnovatech.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 neon-violet mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Phone</p>
                    <p className="text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 neon-blue mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="text-sm">Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neon-blue/10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-muted-foreground">
                © 2025 Vayutrix NovaTech. All rights reserved.
              </div>

              <div className="flex items-center space-x-6">
                <button
                  className="text-sm text-muted-foreground hover:text-neon-teal transition-colors duration-200"
                >
                  Privacy Policy
                </button>
                <button
                  className="text-sm text-muted-foreground hover:text-neon-teal transition-colors duration-200"
                >
                  Terms of Service
                </button>
                <Button
                  onClick={scrollToTop}
                  variant="outline"
                  size="icon"
                  className="border-neon-blue hover:bg-neon-blue/20"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
