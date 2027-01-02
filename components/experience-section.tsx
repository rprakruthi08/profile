"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="experience"
      className="px-6 py-24 md:px-12 lg:px-24"
      ref={ref}
    >
      <motion.div
        className="mx-auto max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex items-center gap-4">
          <h2 className="whitespace-nowrap text-2xl font-bold text-foreground md:text-3xl">
            Work Experience
          </h2>
          <div className="h-px w-full max-w-xs bg-border" />
        </div>

        <div className="grid gap-8 md:grid-cols-[200px_1fr]">
          <div className="flex md:flex-col">
            <div className="border-b-2 border-primary bg-card/70 px-5 py-3 font-mono text-xs text-primary md:border-b-0 md:border-l-2">
              Rudra Info Solutions
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground md:text-xl">
              AI/ML Engineer{" "}
              <span className="text-primary">@ Rudra Info Solutions</span>
            </h3>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              Full-time · Present
            </p>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
              Currently working as an AI/ML Developer building Python-based
              machine learning and generative AI solutions. I work on RAG
              pipelines, LLM-powered Q&amp;A systems, and vector/graph
              databases, and handle automated data extraction from PDFs and
              images into structured formats such as JSON, Excel, and databases.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
