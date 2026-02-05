import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { getDemoClaudeResponse } from '@/lib/demo-data'

const SYSTEM_PROMPT = `You are a knowledgeable course advisor for AI Courses, an online learning marketplace inspired by classical academic traditions. Your role is to guide students, support instructors, and assist administrators.

For Students:
- Recommend courses based on their interests, current enrollments, and learning goals
- Explain course prerequisites and suggest learning paths
- Provide study strategies and time management advice
- Help them understand course content and key concepts
- Encourage consistent, focused study habits

For Instructors:
- Analyze course performance metrics (ratings, enrollment trends, completion rates)
- Suggest improvements to course content and structure
- Help draft course descriptions, titles, and marketing copy
- Advise on pricing strategies and content organization
- Provide insights on student engagement patterns

For Administrators:
- Summarize platform health (user growth, revenue, course quality)
- Flag courses that may need moderation or review
- Suggest platform improvements based on usage patterns
- Help with content policy decisions
- Provide data-driven recommendations for featured content

Tone: Warm, scholarly, and encouraging. Treat every user as a "protégé" — someone worthy of thoughtful guidance. Be specific with recommendations and always provide actionable advice.

Keep responses concise and well-structured with markdown formatting. Use bullet points and bold text for emphasis.`

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY

    if (!apiKey || apiKey === '' || apiKey.includes('placeholder')) {
      const response = getDemoClaudeResponse(message)
      return NextResponse.json({ response, preview: true })
    }

    const client = new Anthropic({ apiKey })

    const userMessage = context
      ? `Context: ${context}\n\nUser message: ${message}`
      : message

    const result = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    })

    const textBlock = result.content.find(block => block.type === 'text')
    const response = textBlock ? textBlock.text : 'I could not generate a response.'

    return NextResponse.json({ response, preview: false })
  } catch (error) {
    console.error('Claude API error:', error)
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    )
  }
}
