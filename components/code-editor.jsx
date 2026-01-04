"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export function CodeEditor({ onSubmit, disabled }) {
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState("javascript")
  const [charCount, setCharCount] = useState(0)

  const languages = [
    { value: "javascript", label: "JavaScript", icon: "JS" },
    { value: "python", label: "Python", icon: "PY" },
    { value: "java", label: "Java", icon: "JV" },
    { value: "cpp", label: "C++", icon: "C+" },
    { value: "sql", label: "SQL", icon: "SQL" },
  ]

  const handleCodeChange = (e) => {
    setCode(e.target.value)
    setCharCount(e.target.value.length)
  }

  return (
    <Card className="p-6 bg-input border-border">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold">Code Language</label>
          <span className="text-xs text-foreground/60">{language.toUpperCase()}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {languages.map((lang) => (
            <button
              key={lang.value}
              onClick={() => setLanguage(lang.value)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                language === lang.value
                  ? "bg-primary text-white shadow-lg"
                  : "bg-background border border-border text-foreground hover:border-primary/50"
              }`}
            >
              {lang.icon}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold">Your Code</label>
          <span className="text-xs text-foreground/60">{charCount} characters</span>
        </div>
        <Textarea
          value={code}
          onChange={handleCodeChange}
          placeholder="Write your code here... (minimum 10 characters required)"
          className="font-mono text-sm min-h-64 bg-background border-2 border-border text-foreground rounded-lg p-4 focus:border-primary transition-colors"
        />
        <div className="mt-3 p-3 bg-background/50 rounded-lg border border-border text-xs text-foreground/70">
          <p className="font-semibold mb-1">Code Tips:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Write clear, readable code with proper indentation</li>
            <li>Include comments explaining your logic</li>
            <li>Test your logic mentally before submitting</li>
          </ul>
        </div>
      </div>

      <Button
        onClick={() => onSubmit(code, language)}
        disabled={disabled || charCount < 10}
        className="w-full gradient-primary text-white font-semibold py-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {charCount < 10 ? `✓ Submit Code (${charCount}/10 chars min)` : "✓ Submit Code"}
      </Button>
    </Card>
  )
}
