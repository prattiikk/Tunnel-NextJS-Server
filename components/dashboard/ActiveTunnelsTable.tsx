'use client';

import { useEffect, useState } from 'react';

type Tunnel = {
    id: string;
    name: string;
    port: number;
    protocol: string;
    totalRequests: string; // Prisma BigInt returns as string in JSON
    totalBandwidth: string;
    lastConnected: string | null;
};

export default function ActiveTunnelsTable() {
    const [tunnels, setTunnels] = useState<Tunnel[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTunnels() {
            try {
                const res = await fetch('/api/dashboard/tunnels'); // adjust the route if needed
                const data = await res.json();
                if (res.ok) {
                    setTunnels(data.tunnels);
                } else {
                    console.error(data.error);
                }
            } catch (err) {
                console.error('Error fetching tunnels:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchTunnels();
    }, []);

    return (
        <section>
            <h2 className="text-xl font-semibold mb-4">Active Tunnels</h2>

            <div className="rounded-xl border border-black/[.08] dark:border-white/[.1] bg-white dark:bg-[#111] max-h-64 overflow-y-auto">
                <table className="min-w-full text-sm">
                    <thead className="sticky top-0 bg-gray-100 dark:bg-[#1c1c1c]">
                        <tr>
                            <th className="text-left px-4 py-2">Name</th>
                            <th className="text-left px-4 py-2">Protocol</th>
                            <th className="text-left px-4 py-2">Port</th>
                            <th className="text-left px-4 py-2">Requests</th>
                            <th className="text-left px-4 py-2">Bandwidth</th>
                            <th className="text-left px-4 py-2">Last Connected</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-2 text-center text-gray-500">
                                    Loading...
                                </td>
                            </tr>
                        ) : tunnels.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-2 text-center text-gray-500">
                                    No active tunnels.
                                </td>
                            </tr>
                        ) : (
                            tunnels.map((tunnel) => (
                                <tr key={tunnel.id} className="border-t border-gray-200 dark:border-gray-800">
                                    <td className="px-4 py-2">{tunnel.name}</td>
                                    <td className="px-4 py-2 uppercase">{tunnel.protocol}</td>
                                    <td className="px-4 py-2">{tunnel.port}</td>
                                    <td className="px-4 py-2">{tunnel.totalRequests}</td>
                                    <td className="px-4 py-2">
                                        {(Number(tunnel.totalBandwidth) / (1024 * 1024)).toFixed(2)} MB
                                    </td>
                                    <td className="px-4 py-2">
                                        {tunnel.lastConnected ? new Date(tunnel.lastConnected).toLocaleString() : '—'}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}