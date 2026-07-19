import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const { name, email, topic, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      // Fallback for local testing if no API key is provided
      console.log('--- NEW CONTACT FORM SUBMISSION ---');
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Topic: ${topic}`);
      console.log(`Message: ${message}`);
      console.log('-----------------------------------');
      console.log('Note: RESEND_API_KEY is not set. Email was not sent via Resend.');

      return NextResponse.json({ success: true, simulated: true });
    }

    const resend = new Resend(resendApiKey);

    const data = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>', // Normally replace this with a verified domain like contact@saadzaib.com
      to: 'saadzaib1123@gmail.com',
      subject: `New Portfolio Inquiry: ${topic} from ${name}`,
      text: `
Name: ${name}
Email: ${email}
Topic: ${topic}

Message:
${message}
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
