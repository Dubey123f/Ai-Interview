"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Video, CheckCircle2 } from "lucide-react"

export function CameraPermission({ onPermissionGranted, onPermissionDenied }) {
  const [loading, setLoading] = useState(false)

  const requestCameraPermission = async () => {
    setLoading(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      stream.getTracks().forEach((track) => track.stop())
      onPermissionGranted()
    } catch (error) {
      console.error("[v0] Camera permission error:", error)
      onPermissionDenied()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <Card className="w-full max-w-md p-8 glass">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Camera Required</h2>
          <p className="text-muted-foreground mb-6">
            We require camera access for this interview. This helps us assess non-verbal communication and ensures
            interview integrity.
          </p>

          <div className="space-y-2 mb-6 text-left">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm">Your video is used only for this interview</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm">No recording or storage of your video</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm">Complete privacy and confidentiality</p>
            </div>
          </div>

          <Button
            onClick={requestCameraPermission}
            disabled={loading}
            className="w-full gradient-primary text-white font-semibold mb-3"
          >
            {loading ? "Requesting..." : "Allow Camera Access"}
          </Button>
          <Button
            onClick={onPermissionDenied}
            variant="outline"
            className="w-full border-border bg-transparent"
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  )
}
