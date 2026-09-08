import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, service, engagementModel, message } = body;

    // Strict validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Please provide a valid name or organization (minimum 2 characters).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: 'Please provide a valid business email address.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return NextResponse.json(
        { error: 'Please provide a brief message or project description (minimum 5 characters).' },
        { status: 400 }
      );
    }

    // Sanitize values
    const sanitizedInquiry = {
      name: name.trim().slice(0, 150),
      email: email.trim().toLowerCase().slice(0, 150),
      phone: phone ? String(phone).trim().slice(0, 30) : null,
      service: service ? String(service).trim().slice(0, 100) : 'General Inquiry',
      engagementModel: engagementModel ? String(engagementModel).trim().slice(0, 100) : 'Direct Paid Solutions',
      message: message.trim().slice(0, 2000),
      receivedAt: new Date().toISOString(),
    };

    console.log('[ENTERPRISE CONSULTATION INQUIRY LOGGED]:', sanitizedInquiry);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Inquiry received successfully. Our executive team will review and connect with you within 24 hours.' 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Internal Error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing your inquiry. Please try again or email us directly at kieyverse@gmail.com.' },
      { status: 500 }
    );
  }
}
