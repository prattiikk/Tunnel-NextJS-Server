import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import jwt from 'jsonwebtoken';

const METABASE_SITE_URL = process.env.METABASE_SITE_URL || "http://localhost:3000";
const METABASE_SECRET_KEY = process.env.METABASE_SECRET_KEY || "603ff975eb73f51ed673f903f2fa49373fd81307a42a785236e8c14b33101888";
const DASHBOARD_ID = process.env.METABASE_DASHBOARD_ID || "6";

export async function POST(request: NextRequest) {
    try {
        // Verify session
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { userId } = await request.json();

        // Validate that the requesting user matches the session user
        if (session.user.id !== userId) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Create JWT payload for Metabase
        const payload = {
            resource: {
                dashboard: parseInt(DASHBOARD_ID)
            },
            params: {
                "userid": [userId]
            },
            exp: Math.round(Date.now() / 1000) + (10 * 60) // 10 minute expiration
        };

        // Sign the token
        const token = jwt.sign(payload, METABASE_SECRET_KEY);

        // Generate iframe URL
        const iframeUrl = `${METABASE_SITE_URL}/embed/dashboard/${token}#bordered=false&titled=false`;

        return NextResponse.json({ iframeUrl });
    } catch (error) {
        console.error('Error generating Metabase dashboard URL:', error);
        return NextResponse.json(
            { error: 'Failed to generate dashboard URL' },
            { status: 500 }
        );
    }
}