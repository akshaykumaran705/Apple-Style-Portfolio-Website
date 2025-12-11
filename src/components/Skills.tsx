import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Code2, Layers, Cloud, Brain, Database } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: any;
  items: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Python", "TypeScript", "JavaScript", "SQL", "R", "C++", "Java"]
  },
  {
    title: "Frameworks",
    icon: Layers,
    items: ["React", "Node.js", "Express", "FastAPI", "Flask", "Tailwind CSS", "Next.js"]
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: ["AWS", "GCP", "Docker", "Kubernetes", "CI/CD", "Serverless"]
  },
  {
    title: "AI & ML",
    icon: Brain,
    items: ["Google Gemini", "LlamaIndex", "XGBoost", "PyTorch", "RAG", "MCP"]
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "InfluxDB", "Firebase", "Redis", "Kafka"]
  }
];

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = category.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative p-8 rounded-3xl bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-6 inline-block p-4 bg-black dark:bg-white rounded-2xl group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-8 h-8 text-white dark:text-black" />
        </div>

        {/* Title */}
        <h3 className="text-2xl mb-6 text-black dark:text-white">
          {category.title}
        </h3>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {category.items.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.1 + i * 0.05 }}
              className="px-3 py-1.5 text-sm bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors duration-300"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 px-6 bg-neutral-50 dark:bg-neutral-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-black dark:text-white">
            Technical Expertise
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent, scalable systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
