import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth'; // Your custom helper to get NextAuth session

export async function GET() {
    const session = await auth();

    if (!session || !session.user?.email) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        // 1. Find the user
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // 2. Get the user's active tunnels
        const tunnels = await prisma.tunnel.findMany({
            where: {
                userId: user.id,
                isActive: true,
            },
            select: { id: true },
        });

        const tunnelIds = tunnels.map((t) => t.id);

        if (tunnelIds.length === 0) {
            return NextResponse.json({ logs: [] });
        }

        // 3. Get recent request logs for those tunnels
        const logs = await prisma.requestLog.findMany({
            where: {
                tunnelId: { in: tunnelIds },
            },
            orderBy: {
                timestamp: 'desc',
            },
            take: 25, // Limit to latest 25
            select: {
                id: true,
                tunnelId: true,
                path: true,
                method: true,
                statusCode: true,
                responseTime: true,
                timestamp: true,
                responseSize: true,
                clientIp: true,
                country: true
            },
        });
        console.log("logs ----- ", logs)

        return NextResponse.json({ logs });
    } catch (error) {
        console.error('Error fetching logs:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}