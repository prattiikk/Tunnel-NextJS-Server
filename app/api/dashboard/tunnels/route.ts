import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function GET() {
    const session = await auth();
    console.log("Session:", session);

    try {
        if (!session || !session.user?.id) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const tunnels = await prisma.tunnel.findMany({
            where: {
                userId: session.user.id,
                isActive: true,
            },
            select: {
                id: true,
                name: true,
                port: true,
                totalRequests: true,
                totalBandwidth: true,
                lastConnected: true,
                protocol: true,
            },
            orderBy: {
                lastConnected: 'desc',
            },
        });

        // Convert BigInt fields to string for serialization
        const serializedTunnels = tunnels.map(tunnel => ({
            ...tunnel,
            totalRequests: tunnel.totalRequests.toString(),
            totalBandwidth: tunnel.totalBandwidth.toString(),
        }));

        console.log("Tunnels from API:", serializedTunnels);

        return NextResponse.json({ tunnels: serializedTunnels });
    } catch (error) {
        console.error('Error fetching tunnels:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}