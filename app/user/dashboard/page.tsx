"use client"

import { signOut, useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, LogOut, User, Mail, Server, Zap, BarChart2, HardDrive } from "lucide-react"
import Image from "next/image"

type SummaryData = {
    name: string | null
    email: string
    totalTunnels: number
    activeTunnels: number
    totalRequests: string
    totalBandwidth: string
}

type Tunnel = {
    id: string
    name: string
    port: number
    protocol: string
    totalRequests: string
    totalBandwidth: string
    lastConnected: string | null
}

type RequestLog = {
    id: string
    path: string
    method: string
    statusCode: number
    responseTime: number
    timestamp: string
    responseSize: number
    clientIp: string
    country?: string | null
}

export default function DashboardPage() {
    const { data: session, status } = useSession()
    const [loading, setLoading] = useState(true)
    const [summary, setSummary] = useState<SummaryData | null>(null)
    const [tunnels, setTunnels] = useState<Tunnel[]>([])
    const [logs, setLogs] = useState<RequestLog[]>([])
    const router = useRouter()

    useEffect(() => {
        if (status === "loading") return

        if (status === "unauthenticated") {
            router.push("/user/signin")
            return
        }

        fetchData()
    }, [status, router])

    const fetchData = async () => {
        try {
            const [summaryRes, tunnelsRes, logsRes] = await Promise.all([
                fetch("/api/dashboard/summary"),
                fetch("/api/dashboard/tunnels"),
                fetch("/api/dashboard/logs"),
            ])

            if (summaryRes.ok) {
                const summaryData = await summaryRes.json()
                setSummary(summaryData)
            }

            if (tunnelsRes.ok) {
                const tunnelsData = await tunnelsRes.json()
                setTunnels(tunnelsData.tunnels)
            }

            if (logsRes.ok) {
                const logsData = await logsRes.json()
                setLogs(logsData.logs)
            }
        } catch (error) {
            console.error("Error fetching data:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleSignOut = async () => {
        await signOut({ callbackUrl: "/" })
    }

    if (loading || status === "loading") {
        return (
            <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
                <main className="row-start-2 flex flex-col items-center gap-8">
                    <span className="text-lg">Loading...</span>
                </main>
            </div>
        )
    }

    if (!session?.user) {
        return null
    }

    const getStatusColor = (status: number) => {
        if (status >= 200 && status < 300) return "text-green-600"
        if (status >= 400 && status < 500) return "text-yellow-600"
        if (status >= 500) return "text-red-600"
        return "text-gray-600"
    }

    const getMethodColor = (method: string) => {
        switch (method.toUpperCase()) {
            case "GET":
                return "text-blue-600"
            case "POST":
                return "text-green-600"
            case "PUT":
                return "text-yellow-600"
            case "DELETE":
                return "text-red-600"
            default:
                return "text-gray-600"
        }
    }

    return (
        <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
            <main className="row-start-2 flex flex-col items-center gap-8 sm:items-start max-w-4xl w-full">
                {/* Header */}
                <div className="flex items-center justify-between w-full mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
                            <ArrowLeft className="h-4 w-4" />
                            Home
                        </Link>
                        <div className="h-4 w-px bg-gray-300" />
                        <h1 className="text-3xl font-bold">Dashboard</h1>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="flex items-center gap-2 text-sm text-red-600 hover:underline hover:underline-offset-4"
                    >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </button>
                </div>

                {/* Overview */}
                {summary && (
                    <section className="w-full space-y-6">
                        <h2 className="text-xl font-semibold">Overview</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
                                {session?.user.image ? (
                                    <Image
                                        src={session.user.image || "/placeholder.svg"}
                                        alt="User Avatar"
                                        width={20}
                                        height={20}
                                        className="rounded-full"
                                    />
                                ) : (
                                    <User className="h-5 w-5 text-gray-600" />
                                )}
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-600">User</p>
                                    <p className="font-medium truncate">{summary.name || "Anonymous"}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Mail className="h-5 w-5 text-gray-600" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-600">Email</p>
                                    <p className="font-medium truncate">{summary.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Server className="h-5 w-5 text-gray-600" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-600">Total Tunnels</p>
                                    <p className="font-medium">{summary.totalTunnels}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
                                <Zap className="h-5 w-5 text-gray-600" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-600">Active Tunnels</p>
                                    <p className="font-medium">{summary.activeTunnels}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
                                <BarChart2 className="h-5 w-5 text-gray-600" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-600">Total Requests</p>
                                    <p className="font-medium">{summary.totalRequests}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-lg border border-black/[.08] bg-white">
                                <HardDrive className="h-5 w-5 text-gray-600" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-600">Total Bandwidth</p>
                                    <p className="font-medium">{(Number(summary.totalBandwidth) / (1024 * 1024)).toFixed(2)} MB</p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Active Tunnels */}
                <section className="w-full space-y-6">
                    <h2 className="text-xl font-semibold">Active Tunnels</h2>
                    {tunnels.length === 0 ? (
                        <div className="rounded-lg border border-black/[.08] bg-white p-8 text-center">
                            <p className="text-gray-600 mb-2">No active tunnels found.</p>
                            <p className="text-sm text-gray-500">Run your CLI to create a tunnel.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {tunnels.map((tunnel) => (
                                <div
                                    key={tunnel.id}
                                    className="flex items-center justify-between p-4 rounded-lg border border-black/[.08] bg-white"
                                >
                                    <div className="flex items-center gap-4">
                                        <div>
                                            <p className="font-medium">{tunnel.name}</p>
                                            <p className="text-sm text-gray-600">
                                                {tunnel.protocol.toUpperCase()} • Port {tunnel.port}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right text-sm text-gray-600">
                                        <p>{tunnel.totalRequests} requests</p>
                                        <p>{(Number(tunnel.totalBandwidth) / (1024 * 1024)).toFixed(2)} MB</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Recent Requests */}
                <section className="w-full space-y-6">
                    <h2 className="text-xl font-semibold">Recent Requests</h2>
                    {logs.length === 0 ? (
                        <div className="rounded-lg border border-black/[.08] bg-white p-8 text-center">
                            <p className="text-gray-600 mb-2">No recent requests found.</p>
                            <p className="text-sm text-gray-500">Requests will appear here once your tunnel receives traffic.</p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {logs.slice(0, 10).map((log) => (
                                <div
                                    key={log.id}
                                    className="flex items-center justify-between p-3 rounded-lg border border-black/[.08] bg-white text-sm"
                                >
                                    <div className="flex items-center gap-4 min-w-0 flex-1">
                                        <span className={`font-medium ${getMethodColor(log.method)}`}>{log.method}</span>
                                        <span className="font-mono text-xs truncate">{log.path}</span>
                                        <span className={`font-medium ${getStatusColor(log.statusCode)}`}>{log.statusCode}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-gray-600 text-xs">
                                        <span>{log.responseTime}ms</span>
                                        <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    )
}
