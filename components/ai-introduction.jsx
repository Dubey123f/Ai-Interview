"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function AIIntroduction({ candidateInfo, onStart }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const synthesisRef = useRef(null)

  const introText = `Hello ${candidateInfo.candidateName}, welcome to the AI-powered interview. I'm your interviewer AI, here to have a fair and objective conversation with you. This is a safe space to showcase your skills. We'll have a relaxed conversation with several questions. You'll have 4 minutes for each answer, but take your time and think through your response. There's no perfect answer - we're interested in your thought process and approach. Let's begin!`

  useEffect(() => {
    synthesisRef.current = window.speechSynthesis
    return () => {
      if (synthesisRef.current) {
        synthesisRef.current.cancel()
      }
    }
  }, [])

  const playIntroduction = () => {
    if (!synthesisRef.current) return

    synthesisRef.current.cancel()
    const utterance = new SpeechSynthesisUtterance(introText)
    utterance.rate = 0.95
    utterance.pitch = 1
    utterance.volume = 1

    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)

    synthesisRef.current.speak(utterance)
  }

  useEffect(() => {
    setTimeout(() => playIntroduction(), 500)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float"></div>
      </div>

      <Card className="w-full max-w-2xl p-8 glass relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
            🤖
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome to Your Interview</h1>
          <p className="text-muted-foreground">A Safe & Fair Evaluation Experience</p>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-lg p-6 mb-8">
          <p className="text-lg leading-relaxed text-foreground">{introText}</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
              ✓
            </div>
            <div>
              <p className="font-semibold">Safe Zone</p>
              <p className="text-sm text-muted-foreground">No judgment - we evaluate your skills objectively</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
              ✓
            </div>
            <div>
              <p className="font-semibold">4 Minutes Per Question</p>
              <p className="text-sm text-muted-foreground">Take your time to think and articulate your answer</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
              ✓
            </div>
            <div>
              <p className="font-semibold">Voice & Code Support</p>
              <p className="text-sm text-muted-foreground">Answer verbally or code directly - your choice</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
              ✓
            </div>
            <div>
              <p className="font-semibold">AI Evaluation</p>
              <p className="text-sm text-muted-foreground">Fair, consistent evaluation powered by advanced AI</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={playIntroduction}
            disabled={isPlaying}
            variant="outline"
            className="flex-1 border-border bg-transparent"
          >
            🔊 {isPlaying ? "Playing..." : "Replay Introduction"}
          </Button>
          <Button onClick={onStart} className="flex-1 gradient-primary text-white font-semibold">
            Ready to Begin →
          </Button>
        </div>
      </Card>
    </div>
  )
}
