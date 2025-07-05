import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; // Adjust to your actual path
import { auth } from '@/lib/auth'; // Your NextAuth v5 `auth()` function

export async function GET() {
    const session = await auth();

    try {
        if (!session || !session.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Fetch user and associated tunnels
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: {
                id: true,
                name: true,
                email: true,
                tunnels: {
                    select: {
                        isActive: true,
                        totalRequests: true,
                        totalBandwidth: true,
                    },
                },
            },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const totalTunnels = user.tunnels.length;
        const activeTunnels = user.tunnels.filter(t => t.isActive).length;
        const totalRequests = user.tunnels.reduce((sum, t) => sum + BigInt(t.totalRequests), BigInt(0));
        const totalBandwidth = user.tunnels.reduce((sum, t) => sum + BigInt(t.totalBandwidth), BigInt(0));

        return NextResponse.json({
            name: user.name,
            email: user.email,
            totalTunnels,
            activeTunnels,
            totalRequests: totalRequests.toString(), // send as string due to BigInt
            totalBandwidth: totalBandwidth.toString(), // send as string due to BigInt
        });

    } catch (error) {
        console.error('Error fetching user summary:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}