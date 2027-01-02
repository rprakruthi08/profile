"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const education = [
  {
    period: "2021 – 2025",
    degree: "B.E. in Electronics & Communication Engineering",
    school: "Sri Siddhartha Institute of Technology, Tumkur",
    score: "8.18 CGPA",
  },
  {
    period: "2020 – 2021",
    degree: "PUC (PCMB)",
    school: "STG Pre-University College, Mandya",
    score: "85.6%",
  },
  {
    period: "2018 – 2019",
    degree: "SSLC",
    school: "St. Anne's High School, Maddur",
    score: "89.92%",
  },
]

const achievements = [
  "First Prize — Technodea-2025, National Level Project Exhibition, SSIT",
  "First Prize — Electro-Realm Expo, State-Level Project Exhibition, SSIT",
  "First Prize — Mini Project Exhibition, Dept. of ECE, SSIT",
  "ELITE NPTEL Certificate — Cloud Computing",
  "Google Cloud Arcade Facilitator Program",
  "Volunteer — Indian Society for Technical Education (ISTE)",
]

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <section
      id="education"
      className="px-6 py-24 md:px-12 lg:px-24"
      ref={ref}
    >
      <motion.div
        className="mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-12 flex items-center gap-4">
          <h2 className="whitespace-nowrap text-2xl font-bold text-foreground md:text-3xl">
            Education &amp; Recognition
          </h2>
          <div className="h-px w-full max-w-xs bg-border" />
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="divide-y divide-border/60 border-y border-border/60">
            {education.map((item) => (
              <div key={item.degree} className="py-5">
                <div className="flex items-baseline justify-between gap-4 font-mono text-xs">
                  <span className="text-primary">{item.period}</span>
                  <span className="text-foreground">{item.score}</span>
                </div>
                <h3 className="mt-1.5 font-semibold text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.school}
                </p>
              </div>
            ))}
          </div>

          <ul className="divide-y divide-border/60 border-y border-border/60">
            {achievements.map((item) => (
              <li
                key={item}
                className="flex gap-3 py-4 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-1 shrink-0 text-primary">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
