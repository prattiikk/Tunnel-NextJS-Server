"use client"

import { signOut, useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, LogOut } from "lucide-react"
import ActiveTunnelsTable from "@/components/dashboard/ActiveTunnelsTable"
import RecentRequestLogs from "@/components/dashboard/ReqLogs"
import UserSummaryCards from "@/components/dashboard/Summary"

export default function DashboardPage() {
    const { data: session, status } = useSession()
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        if (status === "loading") return

        if (status === "unauthenticated") {
            router.push("/user/signin")
            return
        }

        setLoading(false)
    }, [status, router])

    const handleSignOut = async () => {
        await signOut({ callbackUrl: "/" })
    }

    if (loading || status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="text-lg">Loading...</span>
            </div>
        )
    }

    if (!session?.user) {
        return null
    }

    return (
        <div className="min-h-screen p-4 sm:p-8 font-[family-name:var(--font-geist-sans)]">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
                            <ArrowLeft className="h-4 w-4" />
                            Home
                        </Link>
                        <div className="h-4 w-px bg-gray-300" />
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="flex items-center gap-2 text-sm text-red-600 hover:underline hover:underline-offset-4"
                    >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </button>
                </header>

                {/* Content */}
                <div className="space-y-12">
                    <UserSummaryCards />
                    <ActiveTunnelsTable />
                    <RecentRequestLogs />
                </div>
            </div>
        </div>
    )
}
