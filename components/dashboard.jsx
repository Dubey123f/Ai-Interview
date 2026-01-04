"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Microscope as Microphone2, Brain, BarChart3 } from "lucide-react"

export function Dashboard({ onStartInterview, onLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-text mb-2">AI Hiring Interviewer</h1>
            <p className="text-muted-foreground">Conduct professional technical interviews with AI assistance</p>
          </div>
          <Button onClick={onLogout} variant="outline">
            Sign Out
          </Button>
        </div>

        {/* Hero Section */}
        <Card className="p-12 mb-12 glass border-primary/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Ready to Interview?</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Conduct comprehensive technical and behavioral interviews with real-time voice interaction, instant
                scoring, and detailed candidate evaluation.
              </p>
              <Button onClick={onStartInterview} size="lg" className="gradient-primary text-white">
                Start New Interview
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-gradient-primary rounded-lg opacity-20 blur-3xl animate-pulse"></div>
            </div>
          </div>
        </Card>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 glass border-primary/10 hover:border-primary/30 transition-all">
            <div className="mb-3">
              <Microphone2 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2">Voice Interviews</h3>
            <p className="text-sm text-muted-foreground">
              AI speaks questions, you respond naturally. Real voice-to-text transcription with live feedback.
            </p>
          </Card>

          <Card className="p-6 glass border-primary/10 hover:border-primary/30 transition-all">
            <div className="mb-3">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2">AI Evaluation</h3>
            <p className="text-sm text-muted-foreground">
              Instant analysis of technical knowledge, clarity, problem-solving, and communication skills.
            </p>
          </Card>

          <Card className="p-6 glass border-primary/10 hover:border-primary/30 transition-all">
            <div className="mb-3">
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2">Detailed Reports</h3>
            <p className="text-sm text-muted-foreground">
              Comprehensive evaluation with scoring, strengths, improvements, and 30-day roadmap.
            </p>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="p-8 glass">
          <h2 className="text-2xl font-bold mb-8">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-4 text-lg font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Setup</h3>
              <p className="text-sm text-muted-foreground">Enter candidate details, role, and interview preferences</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-4 text-lg font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Interview</h3>
              <p className="text-sm text-muted-foreground">AI asks questions, candidate responds via voice or text</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-4 text-lg font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Evaluate</h3>
              <p className="text-sm text-muted-foreground">AI scores each answer across multiple dimensions</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-4 text-lg font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Report</h3>
              <p className="text-sm text-muted-foreground">Get comprehensive hiring recommendation with insights</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
