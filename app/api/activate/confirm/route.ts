// /app/api/activate/confirm/route.ts

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/authOptions"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
        return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const body = await req.json()
    const { code } = body

    if (!code) {
        return NextResponse.json({ error: "Code is required" }, { status: 400 })
    }


    // Optional: generate token (you can generate JWT or a random one-time string)
    const token = crypto.randomUUID()

    // Fetch the user from the database to get the user ID
    const user = await prisma.user.findUnique({
        where: { email: session.user.email! },
        select: { id: true },
    })

    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    await prisma.deviceAuthCode.update({
        where: { code },
        data: {
            userId: user.id,
            token,
        },
    })

    return NextResponse.json({ success: true })
}