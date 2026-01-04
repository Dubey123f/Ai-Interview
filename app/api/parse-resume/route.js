export async function POST(request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file")

    if (!file) {
      return Response.json({ error: "No file provided" }, { status: 400 })
    }

    const text = await file.text()

    return Response.json({
      text: text,
      success: true,
    })
  } catch (error) {
    console.error("[v0] Resume parse error:", error)
    return Response.json({ error: "Failed to parse resume", text: "" }, { status: 500 })
  }
}
