'use client';

import { useEffect, useState } from 'react';
import { Mail, User, Server, BarChart2, Zap, HardDrive } from 'lucide-react';
import Image from 'next/image'; // add this at the top
import { useSession } from 'next-auth/react';

type SummaryData = {
    name: string | null;
    email: string;
    totalTunnels: number;
    activeTunnels: number;
    totalRequests: string; // from BigInt
    totalBandwidth: string; // from BigInt
};

const cardStyles =
    'rounded-xl border border-black/[.08] dark:border-white/[.1] bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4 transition hover:shadow-md';

export default function UserSummaryCards() {
    const { data: session } = useSession()
    const [summary, setSummary] = useState<SummaryData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchSummary() {
            try {
                const res = await fetch('/api/dashboard/summary');
                const data = await res.json();
                if (res.ok) {
                    setSummary(data);
                } else {
                    console.error(data.error);
                }
            } catch (err) {
                console.error('Error fetching summary:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchSummary();
    }, []);

    if (loading) {
        return (
            <section>
                <h2 className="text-xl font-semibold mb-4">User Overview</h2>
                <p className="text-sm text-gray-500">Loading...</p>
            </section>
        );
    }

    if (!summary) {
        return null;
    }

    return (
        <section>
            <h2 className="text-xl font-semibold mb-4">User Overview</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className={`${cardStyles} flex items-center`}>
                    {session?.user.image && (
                        <Image
                            src={session.user.image}
                            alt="User Avatar"
                            width={30}
                            height={30}
                            className="rounded-full mb-2"
                        />
                    )}
                    <div>

                        <p className="text-sm font-medium">{summary.name || '—'}</p>
                    </div>
                </div>
                <div className={cardStyles}>
                    <Mail size={20} />
                    <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="text-sm font-medium">{summary.email}</p>
                    </div>
                </div>
                <div className={cardStyles}>
                    <Server size={20} />
                    <div>
                        <p className="text-sm text-gray-500">Total Tunnels</p>
                        <p className="text-sm font-medium">{summary.totalTunnels}</p>
                    </div>
                </div>
                <div className={cardStyles}>
                    <Zap size={20} />
                    <div>
                        <p className="text-sm text-gray-500">Active Tunnels</p>
                        <p className="text-sm font-medium">{summary.activeTunnels}</p>
                    </div>
                </div>
                <div className={cardStyles}>
                    <BarChart2 size={20} />
                    <div>
                        <p className="text-sm text-gray-500">Total Requests</p>
                        <p className="text-sm font-medium">{summary.totalRequests}</p>
                    </div>
                </div>
                <div className={cardStyles}>
                    <HardDrive size={20} />
                    <div>
                        <p className="text-sm text-gray-500">Total Bandwidth</p>
                        <p className="text-sm font-medium">
                            {(Number(summary.totalBandwidth) / (1024 * 1024)).toFixed(2)} MB
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}