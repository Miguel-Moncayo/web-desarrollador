import { NextRequest, NextResponse } from 'next/server'

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// In-memory storage for demo purposes (in production, use a database)
let contactSubmissions: ContactFormData[] = []

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()
    
    // Validate required fields
    const { name, email, subject, message } = body
    
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate minimum lengths
    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters' },
        { status: 400 }
      )
    }

    if (subject.length < 3) {
      return NextResponse.json(
        { error: 'Subject must be at least 3 characters' },
        { status: 400 }
      )
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters' },
        { status: 400 }
      )
    }

    // Create submission object
    const submission: ContactFormData = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    }

    // Store the submission (in-memory for demo)
    contactSubmissions.push({
      ...submission,
      timestamp: new Date().toISOString(),
    })

    // Log the submission (in production, you might send an email or save to database)
    console.log('New contact submission:', submission)

    // Here you would typically:
    // 1. Send an email notification
    // 2. Save to a database
    // 3. Trigger a webhook
    // 4. Add to a CRM system
    
    // For demo purposes, we'll just simulate success
    return NextResponse.json(
      { 
        message: 'Message sent successfully',
        submissionId: contactSubmissions.length,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form submission error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // For demo purposes - return all submissions (in production, protect this route)
  return NextResponse.json({
    submissions: contactSubmissions,
    count: contactSubmissions.length,
  })
}