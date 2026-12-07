import { NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Message from '@/models/Message'

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { name, email, message } = body

        // 1. Save to MongoDB (Primary & Reliable)
        try {
            await dbConnect()
            await Message.create({ name, email, message })
            console.log('✅ Message saved to MongoDB')
        } catch (dbError) {
            console.error('❌ MongoDB Save Error:', dbError)
            // We continue even if DB fails, to try the Google Script notification
        }

        // 2. Notify via Google Script (Optional/Notification)
        const scriptUrl = process.env.GOOGLE_SCRIPT_URL

        if (scriptUrl) {
            try {
                const response = await fetch(scriptUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, email, message }),
                    redirect: 'follow'
                })

                if (!response.ok) {
                    const errorText = await response.text()
                    console.warn(`⚠️ Google Script Notification failed (${response.status}):`, errorText.substring(0, 100))
                } else {
                    const responseText = await response.text()
                    try {
                        const result = JSON.parse(responseText)
                        if (result.status === 'error') {
                            console.warn('⚠️ Google Script returned error:', result.message)
                        } else {
                            console.log('🚀 Google Script notification sent')
                        }
                    } catch {
                        console.warn('⚠️ Google Script returned non-JSON response:', responseText.substring(0, 100))
                    }
                }
            } catch (scriptError) {
                console.error('⚠️ Google Script Fetch Error:', scriptError)
            }
        }

        return NextResponse.json({ success: true, message: 'Message sent successfully' })

    } catch (error: any) {
        console.error('Contact form error detail:', error.message || error)
        return NextResponse.json(
            { error: 'Failed to send message', details: error.message },
            { status: 500 }
        )
    }
}

