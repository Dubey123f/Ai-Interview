"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function InterviewReport({ candidateInfo, interviewData, onRestart }) {
  const calculateAverageScore = (scoreType) => {
    if (interviewData.scores.length === 0) return 0
    const sum = interviewData.scores.reduce((acc, score) => acc + (score[scoreType] || 0), 0)
    return Math.round(sum / interviewData.scores.length)
  }

  const technicalAvg = calculateAverageScore("technical")
  const clarityAvg = calculateAverageScore("clarity")
  const problemSolvingAvg = calculateAverageScore("problemSolving")
  const communicationAvg = calculateAverageScore("communication")

  const overallScore = Math.round((technicalAvg + clarityAvg + problemSolvingAvg + communicationAvg) / 4)

  const getHiringRecommendation = () => {
    if (overallScore >= 7) return { text: "Strong Hire", color: "bg-green-500/20 border-green-500/50 text-green-400" }
    if (overallScore >= 6) return { text: "Hire", color: "bg-blue-500/20 border-blue-500/50 text-blue-400" }
    if (overallScore >= 4) return { text: "Weak Hire", color: "bg-yellow-500/20 border-yellow-500/50 text-yellow-400" }
    return { text: "Reject", color: "bg-red-500/20 border-red-500/50 text-red-400" }
  }

  const recommendation = getHiringRecommendation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="p-8 glass gradient-primary text-white">
          <div className="mb-4">
            <h1 className="text-4xl font-bold mb-2">Interview Report</h1>
            <p className="opacity-90">Comprehensive evaluation for {candidateInfo.candidateName}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm opacity-80">Role</p>
              <p className="font-semibold">{candidateInfo.role}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Experience</p>
              <p className="font-semibold">{candidateInfo.experience}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Email</p>
              <p className="font-semibold text-sm">{candidateInfo.email}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Date</p>
              <p className="font-semibold">{new Date(interviewData.startTime).toLocaleDateString()}</p>
            </div>
          </div>
        </Card>

        {/* Overall Score */}
        <Card className="p-8 glass">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Overall Assessment</h2>
              <Badge className={`text-lg px-4 py-2 border ${recommendation.color}`}>{recommendation.text}</Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-primary/10 border border-primary/30 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-primary">{overallScore}</p>
                <p className="text-xs text-muted-foreground mt-1">Overall Score</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-blue-400">{technicalAvg}</p>
                <p className="text-xs text-muted-foreground mt-1">Technical</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-green-400">{clarityAvg}</p>
                <p className="text-xs text-muted-foreground mt-1">Clarity</p>
              </div>
              <div className="bg-purple-500/10 border border-purple-500/30 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-purple-400">{problemSolvingAvg}</p>
                <p className="text-xs text-muted-foreground mt-1">Problem Solving</p>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-orange-400">{communicationAvg}</p>
                <p className="text-xs text-muted-foreground mt-1">Communication</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Q&A Review */}
        <Card className="p-6 glass">
          <h3 className="text-xl font-bold mb-4">📋 Q&A Review</h3>
          <Accordion type="single" collapsible className="w-full">
            {interviewData.questions.map((question, idx) => (
              <AccordionItem key={idx} value={`q-${idx}`}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="text-left flex-1">
                    <p className="font-semibold">Question {idx + 1}</p>
                    <p className="text-sm text-muted-foreground truncate">{question}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <div>
                    <p className="font-semibold mb-2">Question:</p>
                    <p className="text-sm">{question}</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">Candidate's Answer:</p>
                    <p className="text-sm bg-input p-3 rounded">
                      {interviewData.answers[idx] || "(No answer provided)"}
                    </p>
                  </div>
                  {interviewData.scores[idx] && (
                    <div className="grid grid-cols-4 gap-2 text-sm">
                      <div>
                        <p className="text-muted-foreground text-xs">Technical</p>
                        <p className="font-semibold">{interviewData.scores[idx].technical || 0}/10</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Clarity</p>
                        <p className="font-semibold">{interviewData.scores[idx].clarity || 0}/10</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Problem Solving</p>
                        <p className="font-semibold">{interviewData.scores[idx].problemSolving || 0}/10</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Communication</p>
                        <p className="font-semibold">{interviewData.scores[idx].communication || 0}/10</p>
                      </div>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-center pb-8">
          <Button onClick={onRestart} size="lg" className="gradient-primary text-white font-semibold px-8">
            Start New Interview
          </Button>
        </div>
      </div>
    </div>
  )
}
