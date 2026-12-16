import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Resend } from 'resend';
import { EmailTemplate } from '@/components/email/EmailTemplate';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        const feedback = await prisma.feedback.create({
            data: {
                name,
                email,
                message
            }
        });


        let notificationSent = false;

        try {
            const { data, error } = await resend.emails.send({
                from: 'Portfolio Contact <onboarding@resend.dev>',
                to: ['dimalitvinenko34@gmail.com'],
                replyTo: email,
                subject: 'Message from Portfolio',
                react: EmailTemplate({ name, email, message })

            });

            if (error) {
                console.error('Email sending error:', error);
            } else {
                notificationSent = true;
            }

        } catch (error) {
            console.error('Email sending exception:', error);
        }

        return NextResponse.json(
            {
                message: 'Feedback submitted successfully',
                feedbackId: feedback.id,
                notificationSent
            },
            { status: 201 }
        );

    } catch (error) {
        console.error('Create feedback error:', error);

        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}