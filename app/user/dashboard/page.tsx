"use client"

import { signOut, useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, HomeIcon, LogOut } from "lucide-react"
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
            <main className="row-start-2 flex flex-col items-center gap-8 sm:items-start max-w-2xl w-full">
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
                        <span className="hidden sm:inline">Sign Out</span>
                    </button>
                </div>

                {/* Overview */}
                {summary && (
                    <section className="w-full space-y-6">
                        <div className="flex items-center gap-3 mb-4">
                            {session?.user.image && (
                                <Image
                                    src={session.user.image || "/placeholder.svg"}
                                    alt="User Avatar"
                                    width={32}
                                    height={32}
                                    className="rounded-full"
                                />
                            )}
                            <div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <span>Welcome back,</span>
                                    <span className="font-medium">{summary.activeTunnels} active</span>
                                </div>
                                <h2 className="text-xl font-medium">{summary.name || summary.email}</h2>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="text-center p-3 rounded-lg bg-gray-50">
                                <p className="text-lg font-medium">{summary.totalTunnels}</p>
                                <p className="text-xs text-gray-600">Total Tunnels</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-gray-50">
                                <p className="text-lg font-medium">{summary.activeTunnels}</p>
                                <p className="text-xs text-gray-600">Active</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-gray-50">
                                <p className="text-lg font-medium">{summary.totalRequests}</p>
                                <p className="text-xs text-gray-600">Requests</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-gray-50">
                                <p className="text-lg font-medium">{(Number(summary.totalBandwidth) / (1024 * 1024)).toFixed(1)}MB</p>
                                <p className="text-xs text-gray-600">Bandwidth</p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Active Tunnels */}
                <section className="w-full space-y-4">
                    <h2 className="text-xl font-semibold">Active Tunnels</h2>
                    {tunnels.length === 0 ? (
                        <div className="rounded-lg border border-black/[.08] bg-white p-6 text-center">
                            <p className="text-gray-600 mb-1">No active tunnels</p>
                            <p className="text-sm text-gray-500">Run your CLI to create a tunnel</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {tunnels.map((tunnel) => (
                                <div key={tunnel.id} className="p-4 rounded-lg border border-black/[.08] bg-white">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="font-medium">{tunnel.name}</p>
                                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                            {tunnel.protocol.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm text-gray-600">
                                        <span>Port {tunnel.port}</span>
                                        <div className="flex items-center gap-3">
                                            <span>{tunnel.totalRequests} req</span>
                                            <span>{(Number(tunnel.totalBandwidth) / (1024 * 1024)).toFixed(1)}MB</span>
                                        </div>
                                    </div>
                                    {tunnel.lastConnected && (
                                        <p className="text-xs text-gray-500 mt-1">
                                            Last: {new Date(tunnel.lastConnected).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Recent Requests */}
                <section className="w-full space-y-4">
                    <h2 className="text-xl font-semibold">Recent Requests</h2>
                    {logs.length === 0 ? (
                        <div className="rounded-lg border border-black/[.08] bg-white p-6 text-center">
                            <p className="text-gray-600 mb-1">No recent requests</p>
                            <p className="text-sm text-gray-500">Traffic will appear here</p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {logs.slice(0, 8).map((log) => (
                                <div key={log.id} className="p-3 rounded-lg border border-black/[.08] bg-white">
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`text-xs font-medium px-2 py-1 rounded ${getMethodColor(log.method)} bg-gray-50`}
                                            >
                                                {log.method}
                                            </span>
                                            <span className="text-black text-xs mx-1">{log.clientIp}</span>
                                            <span className={`text-xs font-medium ${getStatusColor(log.statusCode)}`}>{log.statusCode}</span>

                                        </div>
                                        <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between">

                                        <span className="font-mono text-xs text-gray-700 truncate flex-1 mr-2">{log.path}</span>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <span>{log.responseTime}ms</span>
                                            {log.country && <span>{log.country}</span>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
                <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row">
                    <Link href="/" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
                        <HomeIcon width={16} height={16} aria-hidden />
                        Home
                    </Link>
                    <Link href="/docs" className="flex items-center gap-2 text-sm hover:underline hover:underline-offset-4">
                        <Image src="/file.svg" alt="" width={16} height={16} aria-hidden />
                        Docs
                    </Link>
                </div>
            </main>
        </div>
    )
}
