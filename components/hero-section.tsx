"use client"

import { motion } from "framer-motion"
import { ArrowDown, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-6 pt-24 pb-16 md:px-12 lg:px-24"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Prakruthi <span className="text-primary">R.</span>
          </h1>

          <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-primary md:text-base">
            AI/ML Engineer
          </p>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            Building RAG systems, machine learning models, and Python
            applications.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Get in Touch
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              View Work
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[360px] lg:mx-0 lg:max-w-[380px] lg:justify-self-end"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="relative aspect-square w-full max-w-[230px] sm:max-w-[300px] lg:max-w-[340px]">
            {/* Soft radial teal glow */}
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/20 blur-3xl"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            />
            {/* Inner rotating ring */}
            <motion.div
              className="absolute -inset-3 rounded-full border border-primary/30 sm:-inset-4"
              animate={{ rotate: 360 }}
              transition={{
                duration: 24,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
            {/* Outer counter-rotating ring */}
            <motion.div
              className="absolute -inset-6 rounded-full border border-primary/20 sm:-inset-8"
              animate={{ rotate: -360 }}
              transition={{
                duration: 34,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
            {/* Circular illustrated portrait (no floating skill badges) */}
            <div className="relative aspect-square overflow-hidden rounded-full border-4 border-primary/50 bg-card shadow-2xl">
              <img
                src="./hero.jpg"
                alt="Prakruthi R workspace illustration"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Minimal scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-primary md:left-12 lg:left-24"
        aria-label="Scroll to About Me"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 text-primary" />
      </a>
    </section>
  )
}
