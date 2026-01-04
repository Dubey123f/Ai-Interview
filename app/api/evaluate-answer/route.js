export async function POST(request) {
  try {
    const body = await request.json()
    const { question, answer, role, experience, answerType } = body

    if (!answer || answer.trim().length === 0) {
      return Response.json(
        {
          technical: 0,
          clarity: 0,
          problemSolving: 0,
          communication: 0,
          feedback: "No answer provided",
        },
        { status: 200 },
      )
    }

    const evaluationPrompt = `You are an EXTREMELY CRITICAL and STRICT technical interviewer. Rate answers HARSHLY. Most candidates get 0-4/10. Only exceptional answers get 7+/10.

ROLE: ${role}
EXPERIENCE: ${experience}
QUESTION TYPE: ${answerType}
QUESTION: "${question}"
ANSWER: "${answer}"

STRICT EVALUATION RULES:
1. Technical Accuracy (0-10): 
   - 0-2: Wrong concepts, fundamentally incorrect
   - 3-4: Major gaps, significant errors
   - 5-6: Partially correct but with issues
   - 7: Mostly correct with minor gaps
   - 8-9: Correct and comprehensive
   - 10: Perfect, expert-level

2. Clarity (0-10):
   - 0-2: Incomprehensible, rambling
   - 3-4: Confused, hard to follow
   - 5-6: Understandable but not clear
   - 7: Clear and well-structured
   - 8-9: Very clear and well-organized
   - 10: Crystal clear, perfectly articulated

3. Problem Solving (0-10):
   - 0-2: No logical approach
   - 3-4: Surface-level thinking
   - 5-6: Basic logic but incomplete
   - 7: Solid systematic approach
   - 8-9: Excellent methodology
   - 10: Outstanding problem analysis

4. Communication (0-10):
   - 0-2: Poor, unprofessional
   - 3-4: Weak communication
   - 5-6: Average but acceptable
   - 7: Good communication
   - 8-9: Excellent communication
   - 10: Outstanding articulation

CRITICAL: Be HARSH. If answer is vague, generic, or lacks depth - score LOW (0-4). 
ONLY score 7+ for genuinely good answers. NEVER score 5+ for average answers.

Respond ONLY as valid JSON (no markdown, no backticks, no extra text):
{"technical": X, "clarity": X, "problemSolving": X, "communication": X, "feedback": "brief reason for scores"}`

    const groqApiKey = process.env.GROQ_API_KEY

    if (!groqApiKey) {
      return Response.json({
        technical: 0,
        clarity: 0,
        problemSolving: 0,
        communication: 0,
        feedback: "API key not configured",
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
        temperature: 0.1,
        max_tokens: 200,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("[v0] Groq API error:", errorData)
      return Response.json({
        technical: 0,
        clarity: 0,
        problemSolving: 0,
        communication: 0,
        feedback: "Evaluation failed - answer too vague",
      })
    }

    const data = await response.json()
    let evaluation = {
      technical: 0,
      clarity: 0,
      problemSolving: 0,
      communication: 0,
      feedback: "Unable to evaluate",
    }

    if (data.choices && data.choices[0]?.message?.content) {
      const text = data.choices[0].message.content

      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0])
          evaluation = {
            technical: Math.min(10, Math.max(0, Math.round(parsed.technical || 0))),
            clarity: Math.min(10, Math.max(0, Math.round(parsed.clarity || 0))),
            problemSolving: Math.min(10, Math.max(0, Math.round(parsed.problemSolving || 0))),
            communication: Math.min(10, Math.max(0, Math.round(parsed.communication || 0))),
            feedback: parsed.feedback || "Insufficient answer quality",
          }
        }
      } catch (parseError) {
        console.error("[v0] JSON parse error:", parseError)
      }
    }

    return Response.json(evaluation)
  } catch (error) {
    console.error("[v0] Evaluation error:", error)
    return Response.json({
      technical: 0,
      clarity: 0,
      problemSolving: 0,
      communication: 0,
      feedback: "Error during evaluation",
    })
  }
}
