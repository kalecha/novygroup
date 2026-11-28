// src/app/(frontend)/api/contact-submit/route.ts
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, services, budget, message } = body

    // 1. Initialize Payload
    const payload = await getPayload({ config: configPromise })

    // 2. (Optional) Save the submission to a Collection for your records
    // You should create a 'ContactSubmissions' collection in Payload first.
    /*
    await payload.create({
      collection: 'contact-submissions',
      data: { name, email, services, budget, message },
    })
    */

    // 3. Use Payload's built-in email adapter to send you the notification
    await payload.sendEmail({
      to: 'hello@novyside.com', // Where you want to receive the email
      subject: `New Project Brief from ${name}`,
      html: `
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Services:</strong> ${services.join(', ')}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    })

    // 4. Return success to the frontend
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    // 5. Log the error for debugging and return a 500 error
    console.error('Contact Form Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
