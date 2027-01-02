"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="about"
      className="px-6 py-24 md:px-12 lg:px-24"
      ref={ref}
    >
      <motion.div
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex items-center gap-4">
          <h2 className="whitespace-nowrap text-2xl font-bold text-foreground md:text-3xl">
            About Me
          </h2>
          <div className="h-px w-full max-w-xs bg-border" />
        </div>

        <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            Hello! My name is Prakruthi, an ECE graduate who enjoys turning
            ideas into intelligent software that works smoothly in the real
            world.
          </p>
          <p>
            Currently, I work as an AI/ML Engineer at{" "}
            <span className="text-primary">Rudra Info Solutions</span>, building
            with Python, machine learning, RAG, and generative AI.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
