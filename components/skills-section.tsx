"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Terminal,
  Wrench,
  Workflow,
  Sparkles,
  Bot,
  FileCode2,
  Globe,
  GitBranch,
  Radio,
  Gauge,
} from "lucide-react"

interface SkillGroup {
  id: string
  title: string
  items: { name: string; icon: React.ComponentType<{ className?: string }> }[]
}

const skillGroups: SkillGroup[] = [
  {
    id: "ai-genai",
    title: "AI & GenAI",
    items: [
      { name: "Machine Learning", icon: Brain },
      { name: "Deep Learning", icon: Layers },
      { name: "Generative AI", icon: Sparkles },
      { name: "LLMs & Fine-tuning", icon: Bot },
      { name: "RAG Pipelines", icon: Layers },
      { name: "MCP", icon: Workflow },
    ],
  },
  {
    id: "frameworks",
    title: "AI Frameworks & Tools",
    items: [
      { name: "LangChain", icon: Workflow },
      { name: "LangSmith", icon: Gauge },
      { name: "ChromaDB", icon: Database },
      { name: "Neo4j", icon: GitBranch },
      { name: "n8n", icon: Workflow },
      { name: "LangFlow", icon: Workflow },
      { name: "Google Gemini", icon: Sparkles },
      { name: "Streamlit", icon: Globe },
      { name: "Playwright", icon: Globe },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    items: [
      { name: "Python", icon: FileCode2 },
      { name: "C", icon: Code2 },
      { name: "C++", icon: Code2 },
      { name: "Linux", icon: Terminal },
    ],
  },
  {
    id: "database",
    title: "Data & Database",
    items: [
      { name: "PostgreSQL", icon: Database },
      { name: "SQLite", icon: Database },
      { name: "Pandas & NumPy", icon: Gauge },
      { name: "Scikit-learn", icon: Brain },
    ],
  },
  {
    id: "tools",
    title: "Tools & Embedded",
    items: [
      { name: "Git & GitHub", icon: GitBranch },
      { name: "GCC & GDB", icon: Wrench },
      { name: "Makefiles", icon: Terminal },
      { name: "Embedded C", icon: Cpu },
      { name: "UART / CAN / SPI / I2C", icon: Radio },
    ],
  },
]

export function SkillsSection() {
  const [activeId, setActiveId] = useState(skillGroups[0].id)
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-35% 0px -55% 0px" },
    )

    skillGroups.forEach((g) => {
      const el = sectionRefs.current[g.id]
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <h2 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
            The Tools
            <br />I Build With
          </h2>
          <div className="mt-4 h-[2px] w-14 bg-primary" />
        </div>

        <div className="grid gap-12 md:grid-cols-[220px_1fr]">
          {/* Sticky scroll-spy category list */}
          <nav className="hidden md:sticky md:top-28 md:flex md:flex-col md:gap-4 md:self-start">
            {skillGroups.map((group) => {
              const isActive = activeId === group.id
              return (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className={`flex items-center gap-3 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-foreground"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  <span
                    className={`h-[2px] transition-all duration-300 ${
                      isActive ? "w-5 bg-primary" : "w-0 bg-primary"
                    }`}
                  />
                  <span>{group.title}</span>
                </a>
              )
            })}
          </nav>

          {/* Right stacked groups */}
          <div className="divide-y divide-border/60">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                id={group.id}
                ref={(el) => {
                  sectionRefs.current[group.id] = el
                }}
                className="scroll-mt-28 py-8 first:pt-0 last:pb-0"
              >
                <h3
                  className={`mb-6 flex items-center gap-3 text-xl font-semibold transition-colors ${
                    activeId === group.id
                      ? "text-foreground"
                      : "text-foreground/85"
                  }`}
                >
                  <span
                    className={`h-5 w-[2px] transition-colors ${
                      activeId === group.id ? "bg-primary" : "bg-border"
                    }`}
                  />
                  {group.title}
                </h3>

                <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <item.icon className="h-5 w-5 shrink-0 text-primary/85" />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
