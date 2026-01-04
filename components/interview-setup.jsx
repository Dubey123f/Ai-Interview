"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MicPermission } from "@/components/mic-permission"
import { CameraPermission } from "@/components/camera-permission"
import { FileText, CheckCircle2 } from "lucide-react"

export function InterviewSetup({ onComplete }) {
  const [formData, setFormData] = useState({
    candidateName: "",
    email: "",
    role: "",
    experience: "",
    techStack: "",
    interviewType: "",
  })

  const [errors, setErrors] = useState({})
  const [showMicPermission, setShowMicPermission] = useState(false)
  const [showCameraPermission, setShowCameraPermission] = useState(false)
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState(false)
  const [resumeFile, setResumeFile] = useState(null)
  const [resumeText, setResumeText] = useState("")
  const [uploadingResume, setUploadingResume] = useState(false)

  const roles = [
    "Frontend Engineer",
    "Backend Engineer",
    "Full Stack Engineer",
    "DevOps Engineer",
    "Data Engineer",
    "Product Manager",
  ]

  const experienceLevels = ["Fresher", "1-3 Years", "3-5 Years", "5+ Years"]
  const interviewTypes = ["Technical + Behavioral + Problem Solving", "Technical Only", "Behavioral Only"]

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }))
    }
  }

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingResume(true)
    setResumeFile(file)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/parse-resume", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()
      setResumeText(data.text || "")
    } catch (error) {
      console.error("[v0] Resume upload error:", error)
      alert("Error uploading resume. Please try again.")
    } finally {
      setUploadingResume(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.candidateName.trim()) newErrors.candidateName = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    if (!formData.role) newErrors.role = "Role is required"
    if (!formData.experience) newErrors.experience = "Experience level is required"
    if (!formData.techStack.trim()) newErrors.techStack = "Tech stack is required"
    if (!formData.interviewType) newErrors.interviewType = "Interview type is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      setShowCameraPermission(true)
    }
  }

  const handleCameraPermissionGranted = () => {
    setCameraPermissionGranted(true)
    setShowCameraPermission(false)
    setShowMicPermission(true)
  }

  const handleCameraPermissionDenied = () => {
    setShowCameraPermission(false)
    alert("Camera is required for this interview. Please enable it and try again.")
  }

  const handleMicPermissionGranted = () => {
    setShowMicPermission(false)
    onComplete(formData, resumeText)
  }

  const handleMicPermissionDenied = () => {
    setShowMicPermission(false)
    alert("Microphone is required for this interview. Please enable it and try again.")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <Card className="w-full max-w-2xl p-8 shadow-2xl glass relative z-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-text">Interview Setup</h1>
          <p className="text-muted-foreground">Provide your details to begin the AI-powered interview</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="p-4 bg-blue-500/10 border-2 border-dashed border-blue-500/30 rounded-lg">
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Upload Resume (Optional)
            </label>
            <input
              type="file"
              accept=".pdf,.txt,.doc,.docx"
              onChange={handleResumeUpload}
              disabled={uploadingResume}
              className="w-full text-sm"
            />
            {resumeFile && (
              <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {resumeFile.name} uploaded and parsed
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Resume helps AI ask more relevant questions based on your background
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Candidate Name</label>
            <Input
              placeholder="John Doe"
              value={formData.candidateName}
              onChange={(e) => handleChange("candidateName", e.target.value)}
              className={`bg-input border-border ${errors.candidateName ? "border-destructive" : ""}`}
            />
            {errors.candidateName && <p className="text-destructive text-sm mt-1">{errors.candidateName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`bg-input border-border ${errors.email ? "border-destructive" : ""}`}
            />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Role</label>
            <Select value={formData.role} onValueChange={(value) => handleChange("role", value)}>
              <SelectTrigger className={`bg-input border-border ${errors.role ? "border-destructive" : ""}`}>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.role && <p className="text-destructive text-sm mt-1">{errors.role}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Experience Level</label>
            <Select value={formData.experience} onValueChange={(value) => handleChange("experience", value)}>
              <SelectTrigger className={`bg-input border-border ${errors.experience ? "border-destructive" : ""}`}>
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                {experienceLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.experience && <p className="text-destructive text-sm mt-1">{errors.experience}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tech Stack</label>
            <Input
              placeholder="e.g. React, Node.js, PostgreSQL"
              value={formData.techStack}
              onChange={(e) => handleChange("techStack", e.target.value)}
              className={`bg-input border-border ${errors.techStack ? "border-destructive" : ""}`}
            />
            {errors.techStack && <p className="text-destructive text-sm mt-1">{errors.techStack}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Interview Type</label>
            <Select value={formData.interviewType} onValueChange={(value) => handleChange("interviewType", value)}>
              <SelectTrigger className={`bg-input border-border ${errors.interviewType ? "border-destructive" : ""}`}>
                <SelectValue placeholder="Select interview type" />
              </SelectTrigger>
              <SelectContent>
                {interviewTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.interviewType && <p className="text-destructive text-sm mt-1">{errors.interviewType}</p>}
          </div>

          <Button type="submit" className="w-full gradient-primary text-white font-semibold py-6 text-lg" size="lg">
            Next: Request Permissions
          </Button>
        </form>
      </Card>

      {showCameraPermission && (
        <CameraPermission
          onPermissionGranted={handleCameraPermissionGranted}
          onPermissionDenied={handleCameraPermissionDenied}
        />
      )}

      {showMicPermission && (
        <MicPermission
          onPermissionGranted={handleMicPermissionGranted}
          onPermissionDenied={handleMicPermissionDenied}
        />
      )}
    </div>
  )
}
