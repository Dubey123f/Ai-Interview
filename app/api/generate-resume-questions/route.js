export async function POST(request) {
  try {
    const { resume, role, experience } = await request.json()

    if (!resume || resume.trim().length < 10) {
      return Response.json({
        questions: [
          "Tell me about your most challenging technical project",
          "How do you approach learning new technologies?",
        ],
      })
    }

    const prompt = `You are an expert technical interviewer. Generate 2 VERY SPECIFIC and CHALLENGING questions based on this resume. Questions should test depth of knowledge and experience.

Resume Content:
${resume}

Role: ${role}
Experience Level: ${experience}

Instructions:
- Questions must reference SPECIFIC skills, projects, or technologies from the resume
- Questions should be CHALLENGING and require detailed answers
- Avoid generic questions
- Each question should be 1-2 sentences
- Format as JSON array with exactly 2 questions

Response ONLY as JSON array (no markdown, no code blocks):
["question1", "question2"]`

    const groqApiKey = process.env.GROQ_API_KEY

    if (!groqApiKey) {
      return Response.json({
        questions: [
          "Tell me about your most relevant experience",
          "Describe a challenging technical problem you solved",
        ],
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
            content: prompt,
          },
        ],
        temperature: 0.5,
        max_tokens: 300,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("[v0] Groq API error:", errorData)
      return Response.json({
        questions: [
          "Tell me about your most relevant experience",
          "Describe a challenging technical problem you solved",
        ],
      })
    }

    const data = await response.json()
    let questions = []

    if (data.choices && data.choices[0]?.message?.content) {
      const text = data.choices[0].message.content.trim()
      try {
        const startIdx = text.indexOf("[")
        const endIdx = text.lastIndexOf("]")

        if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
          const jsonStr = text.substring(startIdx, endIdx + 1)
          questions = JSON.parse(jsonStr)
        }
      } catch (parseError) {
        console.error("[v0] JSON parse error:", parseError)
        console.error("[v0] Attempted to parse:", text)
      }
    }

    return Response.json({
      questions:
        Array.isArray(questions) && questions.length >= 2
          ? questions.slice(0, 2)
          : [
              "Tell me about your experience with the technologies mentioned in your resume",
              "Describe a significant project and the technical challenges you faced",
            ],
    })
  } catch (error) {
    console.error("[v0] Resume questions error:", error)
    return Response.json({
      questions: ["Tell me about your most relevant technical experience", "Describe a challenging problem you solved"],
    })
  }
}
