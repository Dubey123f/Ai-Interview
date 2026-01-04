"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Microscope as Microphone2, CheckCircle2 } from "lucide-react"

export function MicPermission({ onPermissionGranted, onPermissionDenied }) {
  const [requesting, setRequesting] = useState(false)
  const [hasPermission, setHasPermission] = useState(null)

  useEffect(() => {
    const checkPermission = async () => {
      try {
        const result = await navigator.permissions.query({ name: "microphone" })
        if (result.state === "granted") {
          setHasPermission(true)
          onPermissionGranted()
        } else if (result.state === "denied") {
          setHasPermission(false)
          onPermissionDenied()
        }
      } catch (error) {
        console.log("[v0] Permission check not supported")
      }
    }

    checkPermission()
  }, [onPermissionGranted, onPermissionDenied])

  const handleRequestPermission = async () => {
    setRequesting(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach((track) => track.stop())
      setHasPermission(true)
      onPermissionGranted()
    } catch (error) {
      console.error("[v0] Microphone permission denied:", error)
      setHasPermission(false)
      onPermissionDenied()
    } finally {
      setRequesting(false)
    }
  }

  if (hasPermission === true) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <Card className="max-w-md w-full p-8 shadow-2xl glass">
        <div className="text-center">
          <div className="mb-4 w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Microphone2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Microphone Access Required</h2>
          <p className="text-muted-foreground mb-6">
            This interview uses voice recording to capture your responses. We need permission to access your microphone.
          </p>

          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-6 text-sm text-left">
            <p className="font-semibold text-primary mb-2">What you'll need:</p>
            <ul className="text-muted-foreground space-y-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />A working microphone
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                Quiet environment for clear recording
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                Browser permission granted
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              onClick={handleRequestPermission}
              disabled={requesting}
              size="lg"
              className="w-full gradient-primary text-white font-semibold"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Allow Microphone Access
            </Button>
            <Button
              onClick={() => {
                setHasPermission(false)
                onPermissionDenied()
              }}
              variant="outline"
              size="lg"
              className="w-full bg-transparent border-border"
            >
              Cancel
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-4">
            Your audio will only be used for this interview and evaluation.
          </p>
        </div>
      </Card>
    </div>
  )
}
