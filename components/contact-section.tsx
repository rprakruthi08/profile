"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <section
      id="contact"
      className="px-6 py-28 text-center md:px-12 lg:px-24"
      ref={ref}
    >
      <motion.div
        className="mx-auto max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-5 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          Get In Touch
        </h2>
        <p className="mb-10 text-sm leading-relaxed text-muted-foreground md:text-base">
          I&apos;m always happy to connect about AI/ML, Generative AI, or
          interesting engineering projects. Feel free to drop an email or say hi
          on LinkedIn.
        </p>
        <a
          href="mailto:rprakruthi08@gmail.com"
          className="inline-block rounded border border-primary px-8 py-4 font-mono text-sm text-primary transition-colors hover:bg-primary/10"
        >
          Say Hello
        </a>
      </motion.div>
    </section>
  )
}
