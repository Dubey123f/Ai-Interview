"use client"

import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { AuthPage } from "@/components/auth-page"
import { InterviewSetup } from "@/components/interview-setup"
import { InterviewSession } from "@/components/interview-session"
import { InterviewReport } from "@/components/interview-report"
import { Dashboard } from "@/components/dashboard"

export default function Home() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [stage, setStage] = useState("setup")
  const [candidateInfo, setCandidateInfo] = useState(null)
  const [interviewData, setInterviewData] = useState(null)
  const [resumeData, setResumeData] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage onAuthSuccess={() => setStage("dashboard")} />
  }

  const handleSetupComplete = (info, resume) => {
    setCandidateInfo(info)
    setResumeData(resume)
    setInterviewData({
      questions: [],
      answers: [],
      scores: [],
      startTime: new Date(),
    })
    setStage("interview")
  }

  const handleInterviewComplete = (data) => {
    setInterviewData(data)
    setStage("report")
  }

  const handleRestart = () => {
    setCandidateInfo(null)
    setInterviewData(null)
    setResumeData(null)
    setStage("setup")
  }

  const handleLogout = () => {
    auth.signOut()
    setStage("setup")
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {stage === "dashboard" && <Dashboard onStartInterview={() => setStage("setup")} onLogout={handleLogout} />}
      {stage === "setup" && <InterviewSetup onComplete={handleSetupComplete} />}
      {stage === "interview" && (
        <InterviewSession
          candidateInfo={candidateInfo}
          interviewData={interviewData}
          resumeData={resumeData}
          onComplete={handleInterviewComplete}
        />
      )}
      {stage === "report" && (
        <InterviewReport candidateInfo={candidateInfo} interviewData={interviewData} onRestart={handleRestart} />
      )}
    </main>
  )
}
