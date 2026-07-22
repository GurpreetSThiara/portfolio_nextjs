"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState, useEffect, useRef } from "react"
import { X } from "lucide-react"
import { useTheme } from "@/contexts/theme-context"

interface TerminalProps {
  onClose: () => void
}

export default function Terminal({ onClose }: TerminalProps) {
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<Array<{ command: string; output: string[] }>>([])
  const [currentPath] = useState("~/portfolio")
  const inputRef = useRef<HTMLInputElement>(null)
  const { currentTheme } = useTheme()

  const commands = {
    help: {
      description: "Show available commands",
      output: [
        "Available commands:",
        "  help          - Show this help message",
        "  about         - Display information about Gurpreet",
        "  skills        - List technical skills",
        "  projects      - Show recent projects",
        "  contact       - Display contact information",
        "  experience    - Show work experience",
        "  education     - Display educational background",
        "  clear         - Clear terminal",
        "  whoami        - Display current user",
        "  pwd           - Show current directory",
        "  ls            - List directory contents",
        "  theme         - Show current theme info",
      ],
    },
    about: {
      description: "Display information about Gurpreet",
      output: [
        "Gurpreet Singh Thiara - Software Engineer",
        "========================================",
        "🚀 Currently working at Logiciel Solutions Limited",
        "💻 Passionate about building scalable web applications & AI products",
        "🎓 M.Tech in Computer Science FS (9.5 CGPA) | B.Tech CSE (7.8 CGPA)",
        "📍 Based in Ludhiana, Punjab, India",
        "🔥 2+ years of hands-on software development experience",
      ],
    },
    skills: {
      description: "List technical skills",
      output: [
        "Technical Skills:",
        "================",
        "Frontend:      React, Next.js, TypeScript, HTML5, CSS, Tailwind CSS",
        "Backend:       Expressjs, MongoDB, PostgreSQL, REST APIs, Python Flask",
        "DevOps & Tools: Docker, Git, GitHub, Vercel Deployment",
        "AI Tools:      Claude code, Cursor, Windsurf",
      ],
    },
    experience: {
      description: "Show work experience",
      output: [
        "Work Experience:",
        "================",
        "1. Software Engineer (2026-04 - Present)",
        "   Logiciel Solutions Limited | Ludhiana, Punjab",
        "   • AI real estate valuation platform, RateHawk travel reservations, Stripe payments, Admin Portal",
        "2. Associate Software Engineer (2024-09 - 2026-03)",
        "   Logiciel Solutions Limited | Ludhiana, Punjab",
        "3. Intern (2023-09 - 2024-07)",
        "   Virtusa | Gurugram",
      ],
    },
    education: {
      description: "Display educational background",
      output: [
        "Education:",
        "==========",
        "1. Chitkara University - M.Tech Computer Science FS (2022 - 2024) | CGPA: 9.5",
        "2. Dav University - B.Tech Computer Science (2018 - 2022) | CGPA: 7.8",
      ],
    },
    projects: {
      description: "Show recent personal projects",
      output: [
        "Personal Projects:",
        "==================",
        "1. Createfreecv.com - Full-stack AI ATS Resume Builder (https://createfreecv.com)",
        "2. MongoVision - High-performance MongoDB GUI & Explorer (https://mongovision-one.vercel.app/)",
        "3. Cosmos AI - NASA/NOAA Space Telemetry Gemini Reasoning Agent (https://cosmosagent.vercel.app/)",
      ],
    },
    contact: {
      description: "Display contact information",
      output: [
        "Contact Details:",
        "================",
        "Email:    thegurpreetthiara@gmail.com",
        "Phone:    +91 9915116865",
        "Location: Ludhiana, Punjab",
        "LinkedIn: https://www.linkedin.com/in/gurpreetsthiara",
        "GitHub:   https://github.com/GurpreetSThiara",
      ],
    },
    theme: {
      description: "Show current theme information",
      output: [],
    },
    clear: {
      description: "Clear terminal",
      output: [],
    },
    whoami: {
      description: "Display current user",
      output: ["gurpreet@portfolio:~$ Software Engineer & Problem Solver"],
    },
    pwd: {
      description: "Show current directory",
      output: ["/home/gurpreet/portfolio"],
    },
    ls: {
      description: "List directory contents",
      output: [
        "total 8",
        "drwxr-xr-x  2 gurpreet gurpreet 4096 Dec 2024 ./",
        "drwxr-xr-x  3 gurpreet gurpreet 4096 Dec 2024 ../",
        "-rw-r--r--  1 gurpreet gurpreet  256 Dec 2024 about.md",
        "-rw-r--r--  1 gurpreet gurpreet  512 Dec 2024 projects.json",
        "-rw-r--r--  1 gurpreet gurpreet  128 Dec 2024 contact.txt",
        "-rw-r--r--  1 gurpreet gurpreet  384 Dec 2024 skills.yml",
        "-rwxr-xr-x  1 gurpreet gurpreet 1024 Dec 2024 portfolio.sh*",
      ],
    },
  }

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  useEffect(() => {
    // Initial welcome message
    setHistory([
      {
        command: "",
        output: ["Welcome to Gurpreet Singh's Portfolio Terminal! 🚀", "Type 'help' to see available commands.", ""],
      },
    ])
  }, [])

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()

    if (trimmedCmd === "clear") {
      setHistory([])
      return
    }

    if (trimmedCmd === "theme") {
      const themeOutput = [
        `Current Theme: ${currentTheme.name}`,
        `Description: ${currentTheme.description}`,
        `Theme ID: ${currentTheme.id}`,
        "",
        "Use the theme switcher in the top-right corner to change themes!",
      ]
      setHistory((prev) => [...prev, { command: `${currentPath}$ ${cmd}`, output: themeOutput }])
      return
    }

    const command = commands[trimmedCmd as keyof typeof commands]
    const output = command
      ? command.output
      : [`Command not found: ${trimmedCmd}`, "Type 'help' for available commands."]

    setHistory((prev) => [...prev, { command: `${currentPath}$ ${cmd}`, output }])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      handleCommand(input)
      setInput("")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`fixed inset-4 z-50 ${currentTheme.background} ${currentTheme.border} border rounded-lg ${currentTheme.shadow} flex flex-col`}
    >
      {/* Terminal Header */}
      <div
        className={`flex items-center justify-between px-4 py-3 ${currentTheme.cardBg} rounded-t-lg ${currentTheme.border} border-b`}
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#ff5f56] rounded-full cursor-pointer" onClick={onClose}></div>
          <div className="w-3 h-3 bg-[#ffbd2e] rounded-full cursor-pointer"></div>
          <div className="w-3 h-3 bg-[#27ca3f] rounded-full cursor-pointer"></div>
        </div>
        <div className={`${currentTheme.textSecondary} text-sm font-mono`}>gurpreet@portfolio: ~</div>
        <button
          onClick={onClose}
          className={`${currentTheme.textSecondary} hover:${currentTheme.text} transition-colors`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Terminal Content */}
      <div className="flex-1 p-4 overflow-y-auto font-mono text-sm">
        <div className="space-y-2">
          {history.map((entry, index) => (
            <div key={index}>
              {entry.command && (
                <div className={currentTheme.success}>
                  <span className={currentTheme.accent}>gurpreet@portfolio</span>
                  <span className={currentTheme.text}>:</span>
                  <span className={currentTheme.accentSecondary}>~</span>
                  <span className={currentTheme.text}>$ </span>
                  <span className={currentTheme.text}>{entry.command.split("$ ")[1]}</span>
                </div>
              )}
              {entry.output.map((line, lineIndex) => (
                <div key={lineIndex} className={`${currentTheme.text} whitespace-pre-wrap`}>
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center mt-2">
          <span className={currentTheme.accent}>gurpreet@portfolio</span>
          <span className={currentTheme.text}>:</span>
          <span className={currentTheme.accentSecondary}>~</span>
          <span className={currentTheme.text}>$ </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`flex-1 bg-transparent ${currentTheme.text} outline-none ml-1`}
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </motion.div>
  )
}
