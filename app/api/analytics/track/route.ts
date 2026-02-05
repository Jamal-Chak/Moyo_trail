import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

/**
 * Basic Event Tracking API
 * Saves high-level events to the database for dashboarding
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, data } = body;

        // Optional: Save aggregate data to a specific Analytics table if it exists
        // For now, we can just log to stdout or a generic "Event" model if available
        // If "Event" model doesn't exist, we just return success
        // This is a placeholder for a more complex tracking system

        console.log(`Backend tracking: ${name}`, data);

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to track' }, { status: 500 });
    }
}
