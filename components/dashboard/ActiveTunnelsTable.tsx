"use client"

import { useEffect, useState } from "react"

type Tunnel = {
    id: string
    name: string
    port: number
    protocol: string
    totalRequests: string
    totalBandwidth: string
    lastConnected: string | null
}

export default function ActiveTunnelsTable() {
    const [tunnels, setTunnels] = useState<Tunnel[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchTunnels() {
            try {
                const res = await fetch("/api/dashboard/tunnels")
                const data = await res.json()
                if (res.ok) {
                    setTunnels(data.tunnels)
                } else {
                    console.error(data.error)
                }
            } catch (err) {
                console.error("Error fetching tunnels:", err)
            } finally {
                setLoading(false)
            }
        }

        fetchTunnels()
    }, [])

    return (
        <section>
            <h2 className="text-xl font-semibold mb-6">Active Tunnels</h2>

            <div className="rounded-lg border border-black/[.08] bg-white overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-600">Loading tunnels...</div>
                ) : tunnels.length === 0 ? (
                    <div className="p-8 text-center text-gray-600">
                        <p className="mb-2">No active tunnels found.</p>
                        <p className="text-sm">Run your CLI to create a tunnel.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="text-left px-4 py-3 font-medium">Name</th>
                                    <th className="text-left px-4 py-3 font-medium">Protocol</th>
                                    <th className="text-left px-4 py-3 font-medium">Port</th>
                                    <th className="text-left px-4 py-3 font-medium">Requests</th>
                                    <th className="text-left px-4 py-3 font-medium">Bandwidth</th>
                                    <th className="text-left px-4 py-3 font-medium">Last Connected</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tunnels.map((tunnel, index) => (
                                    <tr
                                        key={tunnel.id}
                                        className={`${index !== tunnels.length - 1 ? "border-b border-gray-100" : ""} hover:bg-gray-50`}
                                    >
                                        <td className="px-4 py-3 font-medium">{tunnel.name}</td>
                                        <td className="px-4 py-3 uppercase text-gray-600">{tunnel.protocol}</td>
                                        <td className="px-4 py-3 text-gray-600">{tunnel.port}</td>
                                        <td className="px-4 py-3 text-gray-600">{tunnel.totalRequests}</td>
                                        <td className="px-4 py-3 text-gray-600">
                                            {(Number(tunnel.totalBandwidth) / (1024 * 1024)).toFixed(2)} MB
                                        </td>
                                        <td className="px-4 py-3 text-gray-600">
                                            {tunnel.lastConnected ? new Date(tunnel.lastConnected).toLocaleDateString() : "—"}
                                        </td>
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
