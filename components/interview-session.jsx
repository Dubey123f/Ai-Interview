"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AnswerTimer } from "@/components/answer-timer"
import { CodeEditor } from "@/components/code-editor"
import { AIIntroduction } from "@/components/ai-introduction"
import { VoiceWaves } from "@/components/voice-waves"
import { warmupQuestions, problemSolvingQuestions, technicalQuestions } from "@/data/interview-questions"
import { behavioralQuestions } from "@/data/behavioral-questions"
import { dsaQuestions } from "@/data/dsa-questions"
import { DSACodeEditor } from "@/components/dsa-code-editor"
import { Code, Microscope as Microphone2, Volume2, Square, CheckCircle2, SkipForward } from "lucide-react"

export function InterviewSession({ candidateInfo, interviewData, resumeData, onComplete }) {
  const [showIntro, setShowIntro] = useState(true)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [timerActive, setTimerActive] = useState(false)
  const [answerMode, setAnswerMode] = useState("voice")
  const [cameraActive, setCameraActive] = useState(false)
  const [resumeQuestionsAdded, setResumeQuestionsAdded] = useState(false)
  const [dsaQuestionsAdded, setDsaQuestionsAdded] = useState(false)

  const recognitionRef = useRef(null)
  const synthesisRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const hasInitialized = useRef(false)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = "en-US"

      recognitionRef.current.onstart = () => {
        setIsListening(true)
      }

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = ""
        let finalTranscript = ""

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " "
          } else {
            interimTranscript += transcript
          }
        }

        if (finalTranscript) {
          setTranscript((prev) => prev + finalTranscript)
        } else {
          setTranscript(interimTranscript)
        }
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event) => {
        console.error("[v0] Speech recognition error:", event.error)
      }
    }

    synthesisRef.current = window.speechSynthesis
  }, [])

  useEffect(() => {
    if (showIntro || cameraActive) return

    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          streamRef.current = stream
          setCameraActive(true)
          console.log("[v0] Camera initialized successfully")
        }
      } catch (err) {
        console.error("[v0] Camera error:", err.message)
        setCameraActive(false)
      }
    }

    initCamera()

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [showIntro])

  const generateQuestions = async () => {
    const shuffleArray = (arr) => {
      const array = [...arr]
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
      }
      return array
    }

    const roleQuestions = technicalQuestions[candidateInfo.role] || technicalQuestions["Full Stack Engineer"]
    const selectedTechQuestions = shuffleArray(roleQuestions).slice(0, Math.ceil(roleQuestions.length * 0.4))
    const selectedBehavioralQuestions = shuffleArray(behavioralQuestions).slice(0, 3)
    const selectedProblemQuestions = shuffleArray(problemSolvingQuestions).slice(0, 2)

    const allQuestions = [...shuffleArray(warmupQuestions).slice(0, 2)]

    if (candidateInfo.interviewType.includes("Technical")) {
      const isFresher = candidateInfo.experience === "Fresher"
      const dsaDifficulty = isFresher ? "easy" : candidateInfo.experience.includes("1-3") ? "medium" : "hard"
      const dsaPool = dsaQuestions[dsaDifficulty] || dsaQuestions.easy
      const selectedDSA = shuffleArray(dsaPool).slice(0, 1)

      allQuestions.push(
        ...selectedDSA.map((q) => ({
          text: q.text,
          type: "code",
          difficulty: q.difficulty,
          testCases: q.testCases,
          isDSA: true,
        })),
      )
    }

    if (candidateInfo.interviewType.includes("Technical") || candidateInfo.interviewType.includes("Problem")) {
      allQuestions.push(...selectedTechQuestions)
      allQuestions.push(...selectedProblemQuestions)
    }

    if (candidateInfo.interviewType.includes("Behavioral") || candidateInfo.interviewType.includes("Problem")) {
      allQuestions.push(...selectedBehavioralQuestions)
    }

    if (resumeData && resumeData.trim() && !resumeQuestionsAdded) {
      try {
        const response = await fetch("/api/generate-resume-questions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resume: resumeData,
            role: candidateInfo.role,
            experience: candidateInfo.experience,
          }),
        })

        const data = await response.json()
        if (data.questions && data.questions.length > 0) {
          allQuestions.push(
            ...data.questions.map((q) => ({
              text: q,
              type: "voice",
            })),
          )
          setResumeQuestionsAdded(true)
        }
      } catch (error) {
        console.error("[v0] Error generating resume questions:", error)
      }
    }

    return shuffleArray(allQuestions)
  }

  useEffect(() => {
    if (!hasInitialized.current && !showIntro) {
      hasInitialized.current = true
      generateQuestions().then((generatedQuestions) => {
        setQuestions(generatedQuestions)
        setLoading(false)
        setTimeout(() => {
          speakQuestion(generatedQuestions[0].text)
          setTimerActive(true)
        }, 500)
      })
    }
  }, [showIntro])

  const speakQuestion = (text) => {
    if (!synthesisRef.current) return

    synthesisRef.current.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.pitch = 1
    utterance.volume = 1

    utterance.onstart = () => {
      setIsSpeaking(true)
    }

    utterance.onend = () => {
      setIsSpeaking(false)
    }

    synthesisRef.current.speak(utterance)
  }

  const startRecording = () => {
    if (!recognitionRef.current) return
    setTranscript("")
    recognitionRef.current.start()
    setIsRecording(true)
  }

  const stopRecording = () => {
    if (!recognitionRef.current) return
    recognitionRef.current.stop()
    setIsRecording(false)
  }

  const handleTimeUp = () => {
    setTimerActive(false)
    if (transcript.trim()) {
      handleSubmitAnswer()
    } else {
      handleSkip()
    }
  }

  const handleSubmitAnswer = async () => {
    if (answerMode === "voice" && !transcript.trim()) {
      alert("Please say something or try again")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/evaluate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: questions[currentQuestionIndex].text,
          answer: transcript || "Code submission",
          role: candidateInfo.role,
          experience: candidateInfo.experience,
          answerType: answerMode,
        }),
      })

      const data = await response.json()
      const score = {
        technical: data.technical || 0,
        clarity: data.clarity || 0,
        problemSolving: data.problemSolving || 0,
        communication: data.communication || 0,
      }

      setAnswers([...answers, transcript])
      setScores([...scores, score])
      setTranscript("")
      setAnswerMode("voice")

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setTimerActive(false)
        setTimeout(() => {
          speakQuestion(questions[currentQuestionIndex + 1].text)
          setTimerActive(true)
        }, 500)
      } else {
        handleInterviewEnd([...scores, score], [...answers, transcript])
      }
    } catch (error) {
      console.error("[v0] Error evaluating answer:", error)
      alert("Error evaluating answer. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCodeSubmit = async (code, language) => {
    setIsSubmitting(true)
    const currentQuestion = questions[currentQuestionIndex]

    try {
      const endpoint = currentQuestion.isDSA ? "/api/evaluate-dsa" : "/api/evaluate-answer"

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentQuestion.text,
          code: code,
          language: language,
          role: candidateInfo.role,
          experience: candidateInfo.experience,
        }),
      })

      const data = await response.json()
      const score = {
        technical: data.correctness || 0,
        clarity: data.codeQuality || 0,
        problemSolving: data.timeComplexity || 0,
        communication: data.edgeCaseHandling || 0,
      }

      setAnswers([...answers, `[CODE - ${language}]\n${code}\n\n${data.feedback}`])
      setScores([...scores, score])
      setTranscript("")
      setAnswerMode("voice")

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setTimerActive(false)
        setTimeout(() => {
          if (questions[currentQuestionIndex + 1].type === "code") {
            speakQuestion(questions[currentQuestionIndex + 1].text)
          } else {
            speakQuestion(questions[currentQuestionIndex + 1].text)
          }
          setTimerActive(true)
        }, 500)
      } else {
        handleInterviewEnd(scores, answers)
      }
    } catch (error) {
      console.error("[v0] Error evaluating code:", error)
      alert("Error evaluating code. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSkip = () => {
    setAnswers([...answers, "(Skipped)"])
    setScores([...scores, { technical: 0, clarity: 0, problemSolving: 0, communication: 0 }])
    setTranscript("")
    setAnswerMode("voice")

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setTimerActive(false)
      setTimeout(() => {
        speakQuestion(questions[currentQuestionIndex + 1].text)
        setTimerActive(true)
      }, 500)
    } else {
      handleInterviewEnd(scores, answers)
    }
  }

  const handleInterviewEnd = async (finalScores, finalAnswers) => {
    const thankYouMessage =
      "Thank you so much for taking the time to interview with me today. Your responses were insightful and we appreciate your interest in joining our team. We will review your interview carefully and get back to you soon. Best of luck!"

    setIsSpeaking(true)
    speakQuestion(thankYouMessage)

    setTimeout(() => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }

      const finalInterviewData = {
        questions: questions.map((q) => q.text),
        answers: finalAnswers,
        scores: finalScores,
        startTime: new Date(),
        endTime: new Date(),
      }

      console.log("[v0] Interview complete, sending data:", finalInterviewData)
      onComplete(finalInterviewData)
    }, 4000)
  }

  if (showIntro) {
    return <AIIntroduction candidateInfo={candidateInfo} onStart={() => setShowIntro(false)} />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <Card className="p-8 glass">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg">Loading interview...</p>
          </div>
        </Card>
      </div>
    )
  }

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100
  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-3 p-8 shadow-2xl glass">
          <div className="mb-8 grid grid-cols-3 gap-4 items-start">
            <div>
              <h2 className="text-3xl font-bold">Live Interview</h2>
              <p className="text-muted-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>
            <div>
              <Progress value={progress} className="w-full" />
            </div>
            <div className="flex justify-end">
              <AnswerTimer isActive={timerActive} onTimeUp={handleTimeUp} totalSeconds={240} />
            </div>
          </div>

          {isSpeaking && (
            <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
              <div className="flex items-center gap-3">
                <VoiceWaves isActive={true} size="medium" />
                <div>
                  <p className="text-sm font-semibold text-primary">AI is speaking...</p>
                  <p className="text-xs text-muted-foreground mt-1">Listen carefully to the question</p>
                </div>
              </div>
            </div>
          )}

          <div className="mb-8 p-6 gradient-primary text-white rounded-lg shadow-lg">
            <p className="text-sm font-semibold opacity-90 mb-2 flex items-center gap-2">
              {currentQuestion.type === "code" ? (
                <>
                  <Code className="w-4 h-4" />
                  Coding Question
                </>
              ) : (
                <>
                  <Microphone2 className="w-4 h-4" />
                  Voice Question
                </>
              )}
            </p>
            <p className="text-lg leading-relaxed">{currentQuestion.text}</p>
            <button
              onClick={() => speakQuestion(currentQuestion.text)}
              disabled={isSpeaking}
              className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
            >
              <Volume2 className="w-4 h-4" />
              Repeat Question
            </button>
          </div>

          {currentQuestion.type === "code" ? (
            currentQuestion.isDSA ? (
              <DSACodeEditor
                question={currentQuestion.text}
                difficulty={currentQuestion.difficulty}
                testCases={currentQuestion.testCases}
                onSubmit={handleCodeSubmit}
                disabled={isSubmitting}
                experience={candidateInfo.experience}
              />
            ) : (
              <CodeEditor onSubmit={handleCodeSubmit} disabled={isSubmitting} />
            )
          ) : (
            <>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium">Your Answer (Voice)</label>
                  <div className="flex items-center gap-2">
                    {isRecording && <VoiceWaves isActive={true} size="small" />}
                    {isListening && (
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-xs font-semibold text-red-500">Listening...</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-4 p-4 bg-input border-2 border-border rounded-lg min-h-24 font-mono text-sm">
                  <p className="whitespace-pre-wrap">{transcript || "Start speaking..."}</p>
                </div>

                <div className="flex gap-3 mb-4">
                  <Button
                    onClick={startRecording}
                    disabled={isRecording || isSubmitting || isSpeaking}
                    className={`flex-1 ${isRecording ? "bg-destructive" : "gradient-primary text-white"}`}
                  >
                    <Microphone2 className="w-4 h-4 mr-2" />
                    {isRecording ? "Recording..." : "Start Speaking"}
                  </Button>
                  <Button
                    onClick={stopRecording}
                    variant="outline"
                    size="lg"
                    disabled={!isRecording || isSubmitting}
                    className="flex-1 border-border bg-transparent"
                  >
                    <Square className="w-4 h-4 mr-2" />
                    Stop
                  </Button>
                </div>
              </div>

              {transcript && (
                <div className="mb-6 p-3 bg-green-500/10 border border-green-500/30 rounded flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-green-400 font-semibold">
                    Transcript captured ({transcript.length} characters)
                  </p>
                </div>
              )}
            </>
          )}

          <div className="flex gap-4">
            <Button
              onClick={handleSubmitAnswer}
              disabled={(currentQuestion.type === "voice" && !transcript.trim()) || isSubmitting || isRecording}
              size="lg"
              className="flex-1 gradient-primary text-white font-semibold"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Submit Answer
            </Button>
            <Button
              onClick={handleSkip}
              variant="outline"
              size="lg"
              disabled={isSubmitting || isRecording}
              className="flex-1 border-border bg-transparent"
            >
              <SkipForward className="w-4 h-4 mr-2" />
              Skip Question
            </Button>
          </div>

          <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="font-semibold text-sm mb-2 text-green-400">Safe Interview Zone</p>
            <p className="text-sm text-muted-foreground">
              This is a fair, objective evaluation. Take your time, think through answers, and be yourself.
            </p>
          </div>
        </Card>

        <div className="lg:col-span-1">
          <Card className="p-4 glass sticky top-4">
            <h3 className="text-sm font-semibold mb-3">Live Camera</h3>
            {cameraActive ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full aspect-video rounded-lg bg-black object-cover"
                />
                <div className="mt-3 flex items-center gap-2 p-2 bg-red-500/10 border border-red-500/30 rounded">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <p className="text-xs font-semibold text-red-400">Recording</p>
                </div>
              </>
            ) : (
              <div className="w-full aspect-video rounded-lg bg-slate-700 flex items-center justify-center">
                <p className="text-xs text-muted-foreground text-center">
                  {cameraActive ? "Starting..." : "Initializing camera..."}
                </p>
              </div>
            )}
            <div className="mt-4 text-xs text-muted-foreground space-y-1">
              <p>✓ Audio enabled</p>
              <p>✓ Recording active</p>
              <p>✓ Confidential</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
