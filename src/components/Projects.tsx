import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowUpRight, Brain, Zap, Bus, Heart, ShoppingBag, Wallet, TrendingUp } from 'lucide-react';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  gradient: string;
  iconColor: string;
  tags: string[];
  link: string;
  period: string;
}

const projects: Project[] = [
  {
    title: "FlowPilot",
    subtitle: "AI-Driven Developer Workday Orchestrator",
    description: "An AI-powered productivity system that helps developers maintain deep work mode while handling interruptions using the Model Context Protocol (MCP).",
    icon: Brain,
    gradient: "bg-gradient-to-r from-blue-500 to-blue-300",
    iconColor: "text-blue-500",
    tags: ["Node.js", "TypeScript", "Google Gemini", "Firebase","Model Context Protocol","API Integration"],
    link: "https://github.com/akshaykumaran705/FlowPilot",
    period: "Sep 2025 - Dec 2025"
  },
  {
    title: "RhettRoute (BU Smart Bus)",
    subtitle: "Real-Time Campus Transit Assistant",
    description: "A real-time transit system developed at BU DS+X Hackathon 2025, providing live shuttle tracking and intelligent journey planning.",
    icon: Bus,
    gradient: "bg-gradient-to-r from-red-500 to-red-300",
    iconColor: "text-red-500",
    tags: ["React", "TypeScript", "Google Maps API", "Express"],
    link: "https://github.com/akshaykumaran705/BU-Transit",
    period: "Oct 2025"
  },
  {
    title: "Personalized Activity Treatment Recommender",
    subtitle: "Real-Time Health & Wellness Platform",
    description: "Transforms real-time Apple Watch sensor data into personalized wellness recommendations using signal processing and AI.",
    icon: Heart,
    gradient: "bg-gradient-to-r from-green-500 to-green-300",
    iconColor: "text-green-500",
    tags: ["Python", "FastAPI", "XGBoost", "LlamaIndex", "InfluxDB"],
    link: "https://github.com/akshaykumaran705/Fitness-App",
    period: "Jan 2025 - May 2025"
  },
  {
    title: "RetailSync",
    subtitle: "Real-Time Retail Management System",
    description: "Secure, scalable multi-tenant retail management with real-time inventory tracking and analytics, deployed serverlessly on AWS.",
    icon: ShoppingBag,
    gradient: "bg-gradient-to-r from-yellow-500 to-yellow-300",
    iconColor: "text-yellow-500",
    tags: ["React", "Flask", "PostgreSQL", "Kafka", "AWS"],
    link: "https://github.com/akshaykumaran705/RetailSync-Secure-Multi-Tenant-Real-Time-Retail-Database-Architecture",
    period: "Jan 2025 - May 2025"
  },
  {
    title: "Budget Buddy",
    subtitle: "Intelligent Expense Tracker",
    description: "Python-based financial management application that analyzes bank statements and provides automated expense categorization.",
    icon: Wallet,
    gradient: "bg-gradient-to-r from-purple-500 to-purple-300",
    iconColor: "text-purple-500",
    tags: ["Python", "Pandas"],
    link: "#",
    period: "Sep 2024 - Dec 2024"
  },
  {
    title: "Insurance Cost Prediction",
    subtitle: "Multilinear Regression Analysis",
    description: "Statistical modeling project predicting insurance costs with 77% accuracy based on demographic factors and health metrics.",
    icon: TrendingUp,
    gradient: "bg-gradient-to-r from-pink-500 to-pink-300",
    iconColor: "text-pink-500",
    tags: ["R", "ggplot2", "Statistical Modeling"],
    link: "#",
    period: "Sep 2024 - Dec 2024"
  }
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {/* Glass card */}
        <div className="relative overflow-hidden rounded-3xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-xl border border-neutral-200/50 dark:border-neutral-800/50 shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
          {/* Minimal Banner */}
          <div className={`relative aspect-video overflow-hidden ${project.gradient} dark:opacity-90`}>
            {/* Geometric background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-8">
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="mb-6"
              >
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl">
                  <Icon className="w-16 h-16 text-current" />
                </div>
              </motion.div>

              {/* Title */}
              <h3 className="text-4xl text-white dark:text-white text-center drop-shadow-lg">
                {project.title}
              </h3>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Learn More overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="px-6 py-3 bg-white dark:bg-black text-black dark:text-white rounded-full flex items-center gap-2 shadow-xl">
                Learn More
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className={`${project.iconColor} dark:${project.iconColor} mb-2`}>
                  {project.subtitle}
                </p>
              </div>
              <span className="text-sm text-neutral-500 dark:text-neutral-500 whitespace-nowrap ml-4">
                {project.period}
              </span>
            </div>
            
            <p className="text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-32 px-6 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-black dark:text-white">
            Featured Projects
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl">
            A selection of work spanning AI systems, full-stack applications, and data-driven solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}