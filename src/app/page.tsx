'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import {
  Brain,
  Eye,
  Globe,
  Zap,
  ArrowRight,
  Users,
  Target,
  Award,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  CheckCircle,
  Cpu,
  Sparkles
} from 'lucide-react';
import { useEffect, useState } from 'react';

// Animated particles component
const AnimatedParticles = () => {
  const [particles, setParticles] = useState<Array<{ id: number; size: number; delay: number; x: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 20,
      x: Math.random() * 100,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particles">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden animated-bg">
      <AnimatedParticles />

      <motion.div
        style={{ y }}
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 neon-blue text-glow-blue"
        >
          Vayutrix NovaTech
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xl md:text-2xl lg:text-3xl mb-8 text-muted-foreground font-light"
        >
          Empowering Innovation with AI, Automation, and Vision
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Button
            size="lg"
            className="bg-neon-blue hover:bg-neon-teal text-lg px-8 py-6 rounded-full neon-glow-blue transition-all duration-300 transform hover:scale-105"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Our Solutions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" ref={ref} className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-teal text-glow-teal">
            About Vayutrix NovaTech
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We are a cutting-edge AI & automation solutions provider, pioneering the future of intelligent systems.
            Our expertise spans across artificial intelligence, computer vision, and process automation,
            delivering innovative solutions that transform businesses and industries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Sparkles className="h-12 w-12 neon-blue" />,
              title: "Innovation First",
              description: "Pushing the boundaries of what's possible with AI and automation technologies."
            },
            {
              icon: <Target className="h-12 w-12 neon-teal" />,
              title: "Precision Solutions",
              description: "Tailored solutions that address specific business challenges with surgical precision."
            },
            {
              icon: <Users className="h-12 w-12 neon-violet" />,
              title: "Expert Team",
              description: "World-class engineers and AI specialists dedicated to delivering excellence."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center"
            >
              <div className="mb-6 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Automation",
      description: "Intelligent process automation & IoT integration solutions that streamline operations and boost efficiency.",
      features: ["Process Optimization", "IoT Integration", "Workflow Automation", "Smart Systems"]
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Computer Vision",
      description: "AI-powered vision systems & defect detection for quality control and intelligent monitoring.",
      features: ["Object Detection", "Quality Control", "Real-time Analysis", "Image Processing"]
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Web Design",
      description: "Modern, responsive, interactive websites that deliver exceptional user experiences.",
      features: ["Responsive Design", "Interactive UI", "Performance Optimization", "Modern Frameworks"]
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "LLMS Agentic Solutions",
      description: "Custom agentic AI models & workflow automation for intelligent decision-making systems.",
      features: ["Custom AI Models", "Intelligent Agents", "Workflow Automation", "Decision Systems"]
    }
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-violet text-glow-violet">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive AI and automation solutions designed to transform your business operations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="service-card h-full border-2 border-muted hover:border-neon-blue hover:neon-glow-blue bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 neon-blue">
                      {service.icon}
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 neon-teal" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Section
const WhyChooseUsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    industries: 0,
    experience: 0
  });

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setCounters({
          projects: 150,
          clients: 75,
          industries: 12,
          experience: 8
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  const stats = [
    {
      icon: <Award className="h-8 w-8 neon-blue" />,
      number: counters.projects,
      label: "Projects Delivered",
      suffix: "+"
    },
    {
      icon: <Users className="h-8 w-8 neon-teal" />,
      number: counters.clients,
      label: "Happy Clients",
      suffix: "+"
    },
    {
      icon: <Target className="h-8 w-8 neon-violet" />,
      number: counters.industries,
      label: "Industries Served",
      suffix: ""
    },
    {
      icon: <Cpu className="h-8 w-8 neon-blue" />,
      number: counters.experience,
      label: "Years Experience",
      suffix: "+"
    }
  ];

  return (
    <section id="why-choose-us" ref={ref} className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-blue text-glow-blue">
            Why Choose Vayutrix NovaTech
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Proven expertise, innovative solutions, and a track record of delivering exceptional results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center"
            >
              <div className="mb-4 flex justify-center">
                {stat.icon}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 2, delay: 0.5 + index * 0.2 }}
                className="text-4xl md:text-5xl font-bold mb-2 neon-teal"
              >
                {stat.number}{stat.suffix}
              </motion.div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-violet text-glow-violet">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your business with AI and automation? Let's discuss your project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="p-8 border-2 border-muted hover:border-neon-teal bg-card/50 backdrop-blur">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <Input placeholder="Your Name" className="border-muted focus:border-neon-blue" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input type="email" placeholder="your@email.com" className="border-muted focus:border-neon-blue" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input placeholder="Project Inquiry" className="border-muted focus:border-neon-blue" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    placeholder="Tell us about your project..."
                    rows={6}
                    className="border-muted focus:border-neon-blue resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-neon-teal hover:bg-neon-violet neon-glow-teal transition-all duration-300"
                >
                  Send Message
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6 neon-blue">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="h-5 w-5 neon-teal" />
                  <span>contact@vayutrixnovatech.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="h-5 w-5 neon-violet" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="h-5 w-5 neon-blue" />
                  <span>Silicon Valley, CA</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6 neon-teal">Follow Us</h3>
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Main Page Component
export default function Page() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
