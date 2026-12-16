import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/session';
import {deleteSession} from '@/lib/session';

export async function POST(request: Request) {
    try {
    const { email, password } = await request.json();

    if (!email || !password) {
        return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    await createSession(user.id, user.name);

    return NextResponse.json({ message: 'Login successful' });
}
catch (error) {
    console.error('Error during login:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
}
}
export async function DELETE() {
    try{
    await deleteSession();
    return NextResponse.json({ message: 'Logout successful' });
    } catch (error) {
        console.error('Error during logout:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }

}
