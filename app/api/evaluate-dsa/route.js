export async function POST(request) {
  try {
    const body = await request.json()
    const { question, code, language, role, experience } = body

    if (!code || code.trim().length < 10) {
      return Response.json({
        correctness: 1,
        codeQuality: 1,
        timeComplexity: 1,
        edgeCaseHandling: 0,
        feedback: "Code is too short. Please provide a complete solution.",
      })
    }

    const isExperienced = experience && (experience.includes("5+") || experience.includes("3-5"))
    const isFresher = experience === "Fresher"

    const evaluationPrompt = `You are an EXTREMELY CRITICAL technical interviewer evaluating DSA code solutions.

EXPERIENCE LEVEL: ${experience}
PROGRAMMING LANGUAGE: ${language}
QUESTION: "${question}"
CODE:
\`\`\`${language}
${code}
\`\`\`

EVALUATION RULES:
${
  isExperienced
    ? `EXPERIENCED CANDIDATE (${experience}):
   - Expect OPTIMAL solutions with correct time/space complexity
   - Score 0-2 if: Wrong logic, inefficient for this level, doesn't handle edge cases, poor style
   - Score 3-4 if: Works but suboptimal time/space, minor issues
   - Score 5-6 if: Correct but not elegant, has small inefficiencies
   - Score 7-8 if: Good solution with acceptable complexity
   - Score 9-10 if: Optimal solution, clean code, excellent edge case handling`
    : `FRESHER (Beginner):
   - Expect reasonable approach, not necessarily optimal
   - Score 0-2 if: Wrong logic, major errors, incomplete
   - Score 3-4 if: Logic mostly works but has bugs, handles few edge cases
   - Score 5-6 if: Works correctly for basic cases, some edge cases missed
   - Score 7-8 if: Correct logic, handles most edge cases well
   - Score 9-10 if: Correct, clean, handles edge cases`
}

1. CORRECTNESS (0-10): Does code solve the problem correctly?
2. CODE QUALITY (0-10): Readability, naming, structure, comments?
3. TIME COMPLEXITY (0-10): Is complexity appropriate for experience level?
4. EDGE CASE HANDLING (0-10): Handles null, empty, boundary cases?

RESPONSE FORMAT (ONLY JSON, NO MARKDOWN):
{"correctness": X, "codeQuality": X, "timeComplexity": X, "edgeCaseHandling": X, "feedback": "2-3 sentence critique"}`

    const groqApiKey = process.env.GROQ_API_KEY

    if (!groqApiKey) {
      return Response.json({
        correctness: 0,
        codeQuality: 0,
        timeComplexity: 0,
        edgeCaseHandling: 0,
        feedback: "API not configured",
      })
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: evaluationPrompt,
          },
        ],
        temperature: 0.15,
        max_tokens: 250,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("[v0] Groq API error:", errorData)
      return Response.json({
        correctness: 1,
        codeQuality: 1,
        timeComplexity: 1,
        edgeCaseHandling: 0,
        feedback: "Code logic appears incorrect. Please review the approach.",
      })
    }

    const data = await response.json()
    let evaluation = {
      correctness: 0,
      codeQuality: 0,
      timeComplexity: 0,
      edgeCaseHandling: 0,
      feedback: "Unable to evaluate",
    }

    if (data.choices && data.choices[0]?.message?.content) {
      const text = data.choices[0].message.content

      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0])
          evaluation = {
            correctness: Math.min(10, Math.max(0, Math.round(parsed.correctness || 0))),
            codeQuality: Math.min(10, Math.max(0, Math.round(parsed.codeQuality || 0))),
            timeComplexity: Math.min(10, Math.max(0, Math.round(parsed.timeComplexity || 0))),
            edgeCaseHandling: Math.min(10, Math.max(0, Math.round(parsed.edgeCaseHandling || 0))),
            feedback: parsed.feedback || "Code quality needs improvement",
          }
        }
      } catch (parseError) {
        console.error("[v0] JSON parse error:", parseError)
      }
    }

    return Response.json(evaluation)
  } catch (error) {
    console.error("[v0] DSA evaluation error:", error)
    return Response.json({
      correctness: 0,
      codeQuality: 0,
      timeComplexity: 0,
      edgeCaseHandling: 0,
      feedback: "Error evaluating code",
    })
  }
}
