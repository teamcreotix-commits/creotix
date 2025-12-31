import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, contact, message } = body;

    // Validate required fields
    if (!name || !contact || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Create email content
    const emailSubject = `New Contact Form Submission from ${name}`;
    const emailBody = `
New contact form submission from Creotix.in

Name: ${name}
Contact: ${contact}

Message:
${message}

---
This email was sent from the Creotix.in contact form.
    `.trim();

    // Configure email transporter
    // For Gmail, you'll need to use an App Password (not your regular password)
    // Get it from: https://myaccount.google.com/apppasswords
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'teamcreotix@gmail.com',
        pass: process.env.EMAIL_PASSWORD || process.env.GMAIL_APP_PASSWORD, // Use App Password
      },
    });

    // Send email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER || 'teamcreotix@gmail.com',
        to: 'teamcreotix@gmail.com',
        subject: emailSubject,
        text: emailBody,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1B5E20;">New Contact Form Submission from Creotix.in</h2>
            <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Contact:</strong> ${contact}</p>
            </div>
            <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #FF8C42; margin: 20px 0;">
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
            <p style="color: #666; font-size: 12px; margin-top: 30px;">
              This email was sent from the Creotix.in contact form.
            </p>
          </div>
        `,
      });

      return NextResponse.json(
        { 
          success: true,
          message: 'Thank you for your message. We will get back to you soon!' 
        },
        { status: 200 }
      );
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      
      // If email sending fails, log the data (for development)
      console.log('Contact form submission (email failed):', {
        to: 'teamcreotix@gmail.com',
        subject: emailSubject,
        body: emailBody,
      });

      // Still return success to user (email might be in logs)
      // In production, you might want to use a more reliable service like Resend, SendGrid, etc.
      return NextResponse.json(
        { 
          success: true,
          message: 'Thank you for your message. We will get back to you soon!' 
        },
        { status: 200 }
      );
    }

  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
