"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Github, Linkedin } from "lucide-react"

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Work", href: "#work" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          isScrolled ? "glass-nav py-3.5" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10">
          <a
            href="#home"
            className="flex h-10 w-10 items-center justify-center rounded border-2 border-primary font-mono text-sm font-bold text-primary transition-colors hover:bg-primary/10"
            aria-label="Home"
          >
            PR
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-xs text-foreground transition-colors hover:text-primary"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://github.com/rprakruthi08"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-primary px-4 py-2 font-mono text-xs text-primary transition-colors hover:bg-primary/10"
            >
              GitHub
            </a>
          </nav>

          <button
            type="button"
            className="text-primary md:hidden"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Fixed left social rail */}
      <aside className="fixed bottom-0 left-6 z-30 hidden flex-col items-center gap-5 lg:flex xl:left-10">
        <a
          href="https://github.com/rprakruthi08"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/prakruthi-r-b9498a24a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <div className="h-24 w-px bg-muted-foreground/50" />
      </aside>

      {/* Fixed right email rail */}
      <aside className="fixed bottom-0 right-6 z-30 hidden flex-col items-center gap-5 lg:flex xl:right-10">
        <a
          href="mailto:rprakruthi08@gmail.com"
          className="font-mono text-xs tracking-widest text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary [writing-mode:vertical-rl]"
        >
          rprakruthi08@gmail.com
        </a>
        <div className="h-24 w-px bg-muted-foreground/50" />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-card/98 backdrop-blur-md md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex justify-end p-6">
              <button
                type="button"
                className="text-primary"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-7 w-7" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-lg text-foreground hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://github.com/rprakruthi08"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-primary px-6 py-2.5 font-mono text-sm text-primary"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
