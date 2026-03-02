"use client"

import { useEffect, useState } from "react"

interface TerminalEffectProps {
  commands: string[]
}

export function TerminalEffect({ commands }: TerminalEffectProps) {
  const [displayedCommands, setDisplayedCommands] = useState<string[]>([])
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0)

  useEffect(() => {
    if (currentCommandIndex < commands.length) {
      const timeout = setTimeout(() => {
        setDisplayedCommands((prev) => [...prev, commands[currentCommandIndex]])
        setCurrentCommandIndex((prev) => prev + 1)
      }, 800)

      return () => clearTimeout(timeout)
    }
  }, [currentCommandIndex, commands])

  return (
    <div className="bg-card border border-primary/20 rounded-lg p-6 font-mono text-sm">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
        <div className="h-3 w-3 rounded-full bg-destructive"></div>
        <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
        <div className="h-3 w-3 rounded-full bg-green-500"></div>
        <span className="ml-2 text-muted-foreground">terminal</span>
      </div>
      <div className="space-y-2">
        {displayedCommands.map((command, index) => (
          <div key={index} className="flex items-start gap-2">
            <span className="text-primary">$</span>
            <span className="text-foreground">{command}</span>
          </div>
        ))}
        {currentCommandIndex < commands.length && (
          <div className="flex items-start gap-2">
            <span className="text-primary">$</span>
            <span className="inline-block h-4 w-2 animate-pulse bg-primary"></span>
          </div>
        )}
      </div>
    </div>
  )
}
