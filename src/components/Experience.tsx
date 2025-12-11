import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

interface WorkExperience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

interface Education {
  institution: string;
  degree: string;
  period: string;
}

const workExperiences: WorkExperience[] = [
  {
    company: "Springer Capital",
    role: "Software Engineer Intern",
    period: "Jun 2025 - Aug 2025",
    achievements: [
      "Built enterprise-grade data extraction microservices with Flask-RESTX APIs and PostgreSQL using DLT and OAuth2 authentication, automating Google Calendar and Jira Board data extractions across organizations and reducing manual work from hours to minutes.",
      "Implemented scalable ETL pipelines via DLT with checkpoint-based resumption and async processing, enabling resumable scans of 250+ calendars with 2,500 events per page and supporting 5 concurrent scans in 24-hour windows.",
      "Designed robust API architecture with Flask-RESTX, structured JSON logging, error handling, and Prometheus metrics, achieving 30-second timeouts, 3 retry attempts, and 1,000 requests per hour with auto-generated Swagger docs for 15+ endpoints.",
      "Developed production-ready containerized services using Docker multi-stage builds and PostgreSQL connection pooling, scaling to 100+ records per batch with 7-day cleanup cycles and simplifying multi-environment deployments with docker-compose."
    ]
  },
  {
    company: "NCR",
    role: "Business Analyst Summer Intern",
    period: "May 2023 - Jun 2023",
    achievements: [
      "Improved forecasting accuracy by 25% through the development of a product waterfall model using Python, enabling leadership to make more data-driven strategic decisions and improving resource allocation.",
      "Increased efficiency of market trend analysis by 30% through systematic data collection, tracking, and statistical analysis using SQL and Python, allowing cross-functional teams to identify growth opportunities and adjust strategies faster.",
      "Delivered actionable business insights that reduced decision-making time by 20% by compiling and modeling complex datasets using data science principles and analytical tools, directly supporting agile planning and execution.",
      "Enhanced stakeholder alignment and strategic planning impact by driving adoption of machine learning workflows, which boosted report accuracy by 18% and supported evidence-based decisions in key business initiatives."
    ]
  }
];

const education: Education[] = [
  {
    institution: "Boston University",
    degree: "Master of Science, Applied Data Analytics",
    period: "Sep 2024 - Dec 2025"
  },
  {
    institution: "Vellore Institute of Technology",
    degree: "Bachelor of Technology, Computer Science and Engineering",
    period: "Sep 2020 - May 2024"
  }
];

function ExperienceCard({ experience, index }: { experience: WorkExperience; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-2 w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full" />
      <div className="absolute left-[5px] top-8 w-0.5 h-[calc(100%-2rem)] bg-neutral-200 dark:bg-neutral-800" />

      {/* Content */}
      <div className="ml-8 pb-12">
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
            <div>
              <h3 className="text-2xl text-black dark:text-white mb-1">
                {experience.role}
              </h3>
              <p className="text-lg text-blue-600 dark:text-blue-400">
                {experience.company}
              </p>
            </div>
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 mt-2 md:mt-0">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{experience.period}</span>
            </div>
          </div>

          <ul className="space-y-3">
            {experience.achievements.map((achievement, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.5, delay: index * 0.2 + i * 0.1 }}
                className="flex items-start gap-3 text-neutral-700 dark:text-neutral-300"
              >
                <span className="mt-2 w-1.5 h-1.5 bg-neutral-400 dark:bg-neutral-600 rounded-full flex-shrink-0" />
                <span className="leading-relaxed">{achievement}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function EducationCard({ edu, index }: { edu: Education; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-2 w-3 h-3 bg-purple-600 dark:bg-purple-400 rounded-full" />
      {index < education.length - 1 && (
        <div className="absolute left-[5px] top-8 w-0.5 h-[calc(100%-2rem)] bg-neutral-200 dark:bg-neutral-800" />
      )}

      {/* Content */}
      <div className="ml-8 pb-12">
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="text-2xl text-black dark:text-white mb-1">
                {edu.degree}
              </h3>
              <p className="text-lg text-purple-600 dark:text-purple-400">
                {edu.institution}
              </p>
            </div>
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 mt-2 md:mt-0">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{edu.period}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const workRef = useRef(null);
  const eduRef = useRef(null);
  const workInView = useInView(workRef, { once: true, margin: "-100px" });
  const eduInView = useInView(eduRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32 px-6 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        {/* Work Experience Section */}
        <div ref={workRef} className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={workInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-600 dark:bg-blue-400 rounded-2xl">
                <Briefcase className="w-7 h-7 text-white dark:text-black" />
              </div>
              <h2 className="text-5xl md:text-6xl text-black dark:text-white">
                Work Experience
              </h2>
            </div>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Professional journey building scalable systems and delivering impactful solutions.
            </p>
          </motion.div>

          <div className="relative">
            {workExperiences.map((experience, index) => (
              <ExperienceCard key={experience.company} experience={experience} index={index} />
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div ref={eduRef}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={eduInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-600 dark:bg-purple-400 rounded-2xl">
                <GraduationCap className="w-7 h-7 text-white dark:text-black" />
              </div>
              <h2 className="text-5xl md:text-6xl text-black dark:text-white">
                Education
              </h2>
            </div>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Academic foundation in computer science and data analytics.
            </p>
          </motion.div>

          <div className="relative">
            {education.map((edu, index) => (
              <EducationCard key={edu.institution} edu={edu} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
