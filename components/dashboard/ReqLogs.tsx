"use client"

import { useEffect, useState } from "react"

type RequestLog = {
    id: string
    tunnelId: string
    path: string
    method: string
    statusCode: number
    responseTime: number
    timestamp: string
    responseSize: number
    clientIp: string
    country?: string | null
}

export default function RecentRequestLogs() {
    const [logs, setLogs] = useState<RequestLog[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchLogs() {
            try {
                const res = await fetch("/api/dashboard/logs")
                const data = await res.json()
                if (res.ok) {
                    setLogs(data.logs)
                } else {
                    console.error(data.error)
                }
            } catch (err) {
                console.error("Error fetching logs:", err)
            } finally {
                setLoading(false)
            }
        }

        fetchLogs()
    }, [])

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
        <section>
            <h2 className="text-xl font-semibold mb-6">Recent Requests</h2>

            <div className="rounded-lg border border-black/[.08] bg-white overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-600">Loading request logs...</div>
                ) : logs.length === 0 ? (
                    <div className="p-8 text-center text-gray-600">
                        <p className="mb-2">No recent requests found.</p>
                        <p className="text-sm">Requests will appear here once your tunnel receives traffic.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="text-left px-4 py-3 font-medium">Path</th>
                                    <th className="text-left px-4 py-3 font-medium">Method</th>
                                    <th className="text-left px-4 py-3 font-medium">Status</th>
                                    <th className="text-left px-4 py-3 font-medium">Time</th>
                                    <th className="text-left px-4 py-3 font-medium">Size</th>
                                    <th className="text-left px-4 py-3 font-medium">IP</th>
                                    <th className="text-left px-4 py-3 font-medium">Country</th>
                                    <th className="text-left px-4 py-3 font-medium">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map((log, index) => (
                                    <tr
                                        key={log.id}
                                        className={`${index !== logs.length - 1 ? "border-b border-gray-100" : ""} hover:bg-gray-50`}
                                    >
                                        <td className="px-4 py-3 font-mono text-xs max-w-xs truncate">{log.path}</td>
                                        <td className={`px-4 py-3 font-medium ${getMethodColor(log.method)}`}>{log.method}</td>
                                        <td className={`px-4 py-3 font-medium ${getStatusColor(log.statusCode)}`}>{log.statusCode}</td>
                                        <td className="px-4 py-3 text-gray-600">{log.responseTime}ms</td>
                                        <td className="px-4 py-3 text-gray-600">{(log.responseSize / 1024).toFixed(1)} KB</td>
                                        <td className="px-4 py-3 font-mono text-xs text-gray-600">{log.clientIp}</td>
                                        <td className="px-4 py-3 text-gray-600">{log.country || "—"}</td>
                                        <td className="px-4 py-3 text-gray-600">{new Date(log.timestamp).toLocaleTimeString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    )
}
