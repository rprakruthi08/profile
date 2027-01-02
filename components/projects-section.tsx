"use client"

import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef } from "react"
import { Folder, Github } from "lucide-react"

interface TimelineProject {
  title: string
  subtitle?: string
  description: string
  tags: string[]
  github?: string
}

const aiProjects: TimelineProject[] = [
  {
    title: "AI-Based Clinical Trial Knowledge Assistant",
    description:
      "Built a RAG assistant for querying clinical protocols, Schedules of Activities (SOA), eCRFs, metadata, and edit checks using ChromaDB vector search and Neo4j graph relationships.",
    tags: ["Python", "LangChain", "ChromaDB", "Neo4j", "RAG"],
  },
  {
    title: "AI Predictive Study Insights for Clinical Trials",
    description:
      "Trained a Random Forest Regressor on enrollment, dropout, SAE, and site-activation metrics to forecast trial delays, completion dates, and study health inside a Streamlit dashboard.",
    tags: ["Python", "Scikit-learn", "Joblib", "Streamlit", "Pandas"],
  },
  {
    title: "Lab Reference Range Extraction",
    description:
      "Automated medical PDF extraction into structured records using n8n, LangFlow, Google Gemini, and embeddings, with JSON validation, Excel exports, and PostgreSQL storage.",
    tags: ["n8n", "LangFlow", "Google Gemini", "PostgreSQL", "Python"],
  },
  {
    title: "Facial Recognition Attendance Management System",
    subtitle: "Open Source · Python",
    description:
      "Real-time webcam face recognition using OpenCV and face_recognition that matches faces at quarter resolution and logs attendance into Excel sheets per lecture.",
    tags: ["Python", "OpenCV", "face_recognition", "NumPy"],
    github:
      "https://github.com/rprakruthi08/Facial-Recognition-Attendance-Management-System",
  },
]

const cProjects = [
  {
    title: "Arbitrary Precision Calculator",
    description:
      "CLI calculator for signed integers beyond 64-bit limits using doubly linked lists. Supports +, -, x, and / with Makefile and automated CI tests.",
    tags: ["C", "Linked Lists", "Makefile"],
    github:
      "https://github.com/rprakruthi08/Arbitrary-Precision-Calculator-using-C",
  },
  {
    title: "LSB Image Steganography",
    description:
      "Encodes and recovers secret .txt, .c, .h, and .sh files inside 24-bit BMP images using least-significant-bit manipulation and a magic signature check.",
    tags: ["C", "Bitwise Ops", "BMP"],
    github: "https://github.com/rprakruthi08/Steganography-using-C",
  },
  {
    title: "Inverted Search Engine",
    description:
      "Indexes words across multiple text files into a 27-bucket hash table of linked lists for fast search, display, backup, and restore.",
    tags: ["C", "Hash Tables", "File I/O"],
    github: "https://github.com/rprakruthi08/Inverted-Search-using-C",
  },
  {
    title: "Address Book Management System",
    description:
      "Menu-driven contact manager in C featuring CRUD operations, validation rules, duplicate checks, alphabetical sorting, and file persistence.",
    tags: ["C", "Structs", "File Handling"],
    github: "https://github.com/rprakruthi08/AddressBook-using-C",
  },
]

function TimelineItem({
  project,
  index,
}: {
  project: TimelineProject
  index: number
}) {
  const itemRef = useRef(null)
  const inView = useInView(itemRef, { once: false, margin: "-20% 0px -30% 0px" })

  return (
    <motion.div
      ref={itemRef}
      className="relative pb-14 pl-10 last:pb-2"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
    >
      <span
        className={`absolute left-[-7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
          inView
            ? "scale-110 border-primary bg-primary shadow-[0_0_12px_rgba(100,255,218,0.65)]"
            : "border-primary/50 bg-background"
        }`}
      />

      <h4 className="text-lg font-semibold text-foreground md:text-xl">
        {project.title}
      </h4>
      {project.subtitle && (
        <p className="mt-1 font-mono text-xs text-primary">{project.subtitle}</p>
      )}
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-[11px] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-3 py-1 font-mono text-[11px] text-primary transition-colors hover:bg-primary/10"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="work" className="px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-14 flex items-center gap-4">
          <h2 className="whitespace-nowrap text-2xl font-bold text-foreground md:text-3xl">
            Things I&apos;ve Built
          </h2>
          <div className="h-px w-full max-w-xs bg-border" />
        </div>

        {/* Featured Project — text-only card (photo slot omitted until ready) */}
        <motion.div
          className="mb-24 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs text-primary">
            Featured Project · 1st Prize (State &amp; National)
          </p>
          <h3 className="mt-1 text-2xl font-bold text-foreground">
            CerviHealth
          </h3>
          <div className="mt-4 rounded-md border border-border/60 bg-card p-6 text-sm leading-relaxed text-muted-foreground shadow-xl md:text-base">
            <span className="font-medium text-primary">CerviHealth</span> is a
            nationally recognized healthcare project focused on cervical cancer
            screening. The Android-based colposcope workflow supports capturing
            cervical images, organizing case details for clinical review, and
            streamlining screening follow-ups.
          </div>
          <p className="mt-4 space-x-3 font-mono text-xs text-muted-foreground">
            <span>Android</span>
            <span>Healthcare</span>
            <span>Medical Imaging</span>
          </p>
        </motion.div>

        {/* Scroll-linked vertical timeline for AI & GenAI projects */}
        <div
          ref={timelineRef}
          className="mb-28 grid gap-10 md:grid-cols-[200px_1fr]"
        >
          <div className="md:sticky md:top-28 md:self-start">
            <h3 className="text-lg font-semibold text-primary">Projects</h3>
          </div>

          <div className="relative">
            <div className="absolute bottom-2 left-0 top-1.5 w-[2px] bg-border" />
            <motion.div
              className="absolute bottom-2 left-0 top-1.5 w-[2px] origin-top bg-primary"
              style={{ scaleY: lineScale }}
            />

            {aiProjects.map((project, index) => (
              <TimelineItem
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Some of My Other Projects (Folder-card grid for C repos) */}
        <div>
          <h3 className="mb-10 text-center text-2xl font-bold text-foreground">
            Some of My Other Projects
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cProjects.map((project, index) => (
              <motion.a
                key={project.title}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-md border border-border/50 bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <Folder className="h-9 w-9 text-primary" strokeWidth={1.5} />
                    <Github className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <h4 className="mb-2 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <p className="mt-6 font-mono text-[11px] text-muted-foreground/80">
                  {project.tags.join("  ")}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
