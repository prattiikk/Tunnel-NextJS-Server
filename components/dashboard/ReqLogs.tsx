'use client';

import { useEffect, useState } from 'react';

type RequestLog = {
    id: string;
    tunnelId: string;
    path: string;
    method: string;
    statusCode: number;
    responseTime: number;
    timestamp: string;
    responseSize: number;
    clientIp: string;
    country?: string | null;
};

export default function RecentRequestLogs() {
    const [logs, setLogs] = useState<RequestLog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLogs() {
            try {
                const res = await fetch('/api/dashboard/logs');
                const data = await res.json();
                if (res.ok) {
                    setLogs(data.logs);
                } else {
                    console.error(data.error);
                }
            } catch (err) {
                console.error('Error fetching logs:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchLogs();
    }, []);

    return (
        <section>
            <h2 className="text-xl font-semibold mb-4">Recent Requests</h2>
            <div className="rounded-xl border border-black/[.08] dark:border-white/[.1] bg-white dark:bg-[#111] max-h-64 overflow-y-auto">
                <table className="min-w-full text-sm">
                    <thead className="sticky top-0 bg-gray-100 dark:bg-[#1c1c1c]">
                        <tr>
                            <th className="text-left px-4 py-2">Path</th>
                            <th className="text-left px-4 py-2">Method</th>
                            <th className="text-left px-4 py-2">Status</th>
                            <th className="text-left px-4 py-2">Response Time</th>
                            <th className="text-left px-4 py-2">Size</th>
                            <th className="text-left px-4 py-2">IP</th>
                            <th className="text-left px-4 py-2">Country</th>
                            <th className="text-left px-4 py-2">Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={8} className="px-4 py-2 text-center text-gray-500">
                                    Loading...
                                </td>
                            </tr>
                        ) : logs.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="px-4 py-2 text-center text-gray-500">
                                    No recent logs.
                                </td>
                            </tr>
                        ) : (
                            logs.map((log) => (
                                <tr key={log.id} className="border-t border-gray-200 dark:border-gray-800">
                                    <td className="px-4 py-2">{log.path}</td>
                                    <td className="px-4 py-2">{log.method}</td>
                                    <td className="px-4 py-2">{log.statusCode}</td>
                                    <td className="px-4 py-2">{log.responseTime}ms</td>
                                    <td className="px-4 py-2">
                                        {(log.responseSize / 1024).toFixed(1)} KB
                                    </td>
                                    <td className="px-4 py-2">{log.clientIp}</td>
                                    <td className="px-4 py-2">{log.country || '—'}</td>
                                    <td className="px-4 py-2">
                                        {new Date(log.timestamp).toLocaleString()}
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