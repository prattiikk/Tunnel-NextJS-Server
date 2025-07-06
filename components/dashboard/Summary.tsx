"use client"

import { useEffect, useState } from "react"
import { Mail, User, Server, BarChart2, Zap, HardDrive } from "lucide-react"
import Image from "next/image"
import { useSession } from "next-auth/react"

type SummaryData = {
    name: string | null
    email: string
    totalTunnels: number
    activeTunnels: number
    totalRequests: string
    totalBandwidth: string
}

export default function UserSummaryCards() {
    const { data: session } = useSession()
    const [summary, setSummary] = useState<SummaryData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchSummary() {
            try {
                const res = await fetch("/api/dashboard/summary")
                const data = await res.json()
                if (res.ok) {
                    setSummary(data)
                } else {
                    console.error(data.error)
                }
            } catch (err) {
                console.error("Error fetching summary:", err)
            } finally {
                setLoading(false)
            }
        }

        fetchSummary()
    }, [])

    if (loading) {
        return (
            <section>
                <h2 className="text-xl font-semibold mb-6">Overview</h2>
                <p className="text-gray-600">Loading...</p>
            </section>
        )
    }

    if (!summary) {
        return null
    }

    const stats = [
        {
            icon: session?.user.image ? (
                <Image
                    src={session.user.image || "/placeholder.svg"}
                    alt="User Avatar"
                    width={20}
                    height={20}
                    className="rounded-full"
                />
            ) : (
                <User size={20} />
            ),
            label: "User",
            value: summary.name || "Anonymous",
        },
        {
            icon: <Mail size={20} />,
            label: "Email",
            value: summary.email,
        },
        {
            icon: <Server size={20} />,
            label: "Total Tunnels",
            value: summary.totalTunnels.toString(),
        },
        {
            icon: <Zap size={20} />,
            label: "Active Tunnels",
            value: summary.activeTunnels.toString(),
        },
        {
            icon: <BarChart2 size={20} />,
            label: "Total Requests",
            value: summary.totalRequests,
        },
        {
            icon: <HardDrive size={20} />,
            label: "Total Bandwidth",
            value: `${(Number(summary.totalBandwidth) / (1024 * 1024)).toFixed(2)} MB`,
        },
    ]

    return (
        <section>
            <h2 className="text-xl font-semibold mb-6">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white hover:bg-gray-50 transition-colors"
                    >
                        <div className="text-gray-600">{stat.icon}</div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm text-gray-600">{stat.label}</p>
                            <p className="font-medium truncate">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
