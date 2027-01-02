"use client"

import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="px-6 pb-8 pt-6 text-center">
      <div className="mb-5 flex justify-center gap-6 lg:hidden">
        <a
          href="https://github.com/rprakruthi08"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted-foreground hover:text-primary"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/prakruthi-r-b9498a24a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted-foreground hover:text-primary"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a
          href="mailto:rprakruthi08@gmail.com"
          aria-label="Email"
          className="text-muted-foreground hover:text-primary"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        Built by Prakruthi R
      </p>
    </footer>
  )
}
