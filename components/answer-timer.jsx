"use client"

import { useEffect, useState } from "react"

export function AnswerTimer({ isActive, onTimeUp, totalSeconds = 240 }) {
  const [timeRemaining, setTimeRemaining] = useState(totalSeconds)

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, onTimeUp])

  useEffect(() => {
    setTimeRemaining(totalSeconds)
  }, [totalSeconds, isActive])

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60
  const percentage = (timeRemaining / totalSeconds) * 100

  const getTimerColor = () => {
    if (percentage > 50) return "from-green-500 to-green-600"
    if (percentage > 25) return "from-yellow-500 to-yellow-600"
    return "from-red-500 to-red-600"
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - percentage / 100)}`}
            className={`bg-gradient-to-r ${getTimerColor()} transition-all duration-1000`}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <div className={`text-2xl font-bold bg-gradient-to-r ${getTimerColor()} bg-clip-text text-transparent`}>
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </div>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Time Remaining</p>
    </div>
  )
}
