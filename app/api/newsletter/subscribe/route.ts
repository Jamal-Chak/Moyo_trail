import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendEmail, generateNewsletterWelcomeEmail } from '@/lib/services/email';

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email || !email.includes('@')) {
            return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
        }

        // Check if already subscribed
        const existing = await (prisma as any).newsletterSubscriber.findUnique({
            where: { email }
        });

        if (existing) {
            if (existing.active) {
                return NextResponse.json({ message: 'Already subscribed' });
            } else {
                // Re-activate if they were unsubscribed
                await (prisma as any).newsletterSubscriber.update({
                    where: { email },
                    data: { active: true }
                });
                return NextResponse.json({ success: true, message: 'Welcome back!' });
            }
        }

        // Create new subscriber
        await (prisma as any).newsletterSubscriber.create({
            data: { email }
        });

        // Send welcome email
        await sendEmail({
            to: email,
            subject: 'Welcome to MOYO Trail! 🏕️ Your 10% discount awaits',
            html: generateNewsletterWelcomeEmail()
        });

        return NextResponse.json({ success: true, message: 'Subscribed successfully' });

    } catch (error) {
        console.error('Newsletter error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
