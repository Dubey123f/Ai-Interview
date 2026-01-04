"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export function DSACodeEditor({ question, difficulty, testCases, onSubmit, disabled, experience }) {
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState("javascript")
  const [charCount, setCharCount] = useState(0)
  const [showTestCases, setShowTestCases] = useState(false)

  const languages = [
    { value: "javascript", label: "JavaScript", icon: "JS" },
    { value: "python", label: "Python", icon: "PY" },
    { value: "java", label: "Java", icon: "JV" },
    { value: "cpp", label: "C++", icon: "C+" },
  ]

  const difficultyColors = {
    easy: "bg-green-500/20 border-green-500/30 text-green-400",
    medium: "bg-yellow-500/20 border-yellow-500/30 text-yellow-400",
    hard: "bg-red-500/20 border-red-500/30 text-red-400",
  }

  const handleCodeChange = (e) => {
    setCode(e.target.value)
    setCharCount(e.target.value.length)
  }

  const handleSubmit = () => {
    onSubmit(code, language)
  }

  return (
    <Card className="p-6 bg-input border-border space-y-4">
      <div className="grid grid-cols-2 gap-4 items-start">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold">Code Language</label>
            <span className="text-xs text-foreground/60">{language.toUpperCase()}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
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

        <div>
          <div className={`p-3 rounded-lg border-2 ${difficultyColors[difficulty] || difficultyColors.medium}`}>
            <p className="text-xs font-bold uppercase mb-1">Difficulty Level</p>
            <p className="text-lg font-bold capitalize">{difficulty}</p>
            <p className="text-xs mt-1 opacity-80">
              {difficulty === "easy" && "Basic concepts, straightforward logic"}
              {difficulty === "medium" && "Requires optimization and planning"}
              {difficulty === "hard" && "Complex algorithms, optimal solutions required"}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold">Your Solution</label>
          <span className="text-xs text-foreground/60">{charCount} characters</span>
        </div>
        <Textarea
          value={code}
          onChange={handleCodeChange}
          placeholder={`Write your ${language} solution here...\n\nTip: Start with clear variable names and add comments explaining your approach.`}
          className="font-mono text-sm min-h-80 bg-background border-2 border-border text-foreground rounded-lg p-4 focus:border-primary transition-colors"
        />
        <div className="mt-3 p-3 bg-background/50 rounded-lg border border-border text-xs text-foreground/70">
          <p className="font-semibold mb-2">DSA Solution Guidelines:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Write clear, readable code with meaningful variable names</li>
            <li>Include comments explaining your approach and key logic</li>
            <li>Handle edge cases: empty inputs, null values, boundary conditions</li>
            <li>
              {difficulty === "hard"
                ? "Optimize for time and space complexity - O(n) solutions preferred"
                : difficulty === "medium"
                  ? "Balance correctness with reasonable time complexity"
                  : "Focus on correct logic first, then optimize if needed"}
            </li>
          </ul>
        </div>
      </div>

      <div className="mb-4">
        <button
          onClick={() => setShowTestCases(!showTestCases)}
          className="text-sm font-semibold text-primary hover:underline flex items-center gap-2"
        >
          {showTestCases ? "▼" : "▶"} View Test Cases ({testCases.length})
        </button>
        {showTestCases && (
          <div className="mt-3 bg-background/50 rounded-lg border border-border p-3 space-y-2">
            {testCases.map((tc, idx) => (
              <div key={idx} className="text-xs font-mono space-y-1">
                <p className="text-blue-400">Input: {tc.input}</p>
                <p className="text-green-400">Expected: {tc.expected}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={handleSubmit}
          disabled={disabled || charCount < 20}
          className="gradient-primary text-white font-semibold py-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {charCount < 20 ? `✓ Submit (${charCount}/20 min)` : "✓ Submit Solution"}
        </Button>
        <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg text-xs">
          <p className="font-semibold text-purple-400 mb-1">Expected Feedback:</p>
          <p className="text-foreground/70">Correctness, code quality, complexity, edge cases</p>
        </div>
      </div>
    </Card>
  )
}
