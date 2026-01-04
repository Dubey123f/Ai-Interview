"use client"

export function VoiceWaves({ isActive, size = "medium" }) {
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-16 h-16",
  }

  if (!isActive) return null

  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center gap-1`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="w-1 bg-gradient-to-t from-primary to-secondary rounded-full"
          style={{
            height: `${20 + i * 15}%`,
            animation: `wave 0.6s ease-in-out ${i * 0.1}s infinite`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes wave {
          0%,
          100% {
            height: 20%;
            opacity: 0.5;
          }
          50% {
            height: 100%;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
