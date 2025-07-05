'use client';

import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
// import { Server, Globe, BarChart } from 'lucide-react';
import ActiveTunnelsTable from '@/components/dashboard/ActiveTunnelsTable';
import RecentRequestLogs from '@/components/dashboard/ReqLogs';
import UserSummaryCards from '@/components/dashboard/Summary';
import { useRouter } from 'next/navigation';

type Tunnel = {
    id: string;
    name: string;
    isActive: boolean;
    port: number;
    protocol: string;
    description?: string;
    totalRequests: number;
    totalBandwidth: number;
};

type RequestLog = {
    id: string;
    path: string;
    method: string;
    statusCode: number;
    responseTime: number;
    timestamp: string;
};

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const [tunnels, setTunnels] = useState<Tunnel[]>([]);
    const [logs, setLogs] = useState<RequestLog[]>([]);
    const [loading, setLoading] = useState(true)
    const router = useRouter()


    useEffect(() => {
        if (status === "loading") return

        if (status === "unauthenticated") {
            router.push("/user/signin")
            return
        }

        setLoading(false)
    }, [status])

    const handleSignOut = async () => {
        await signOut({ callbackUrl: "/" })
    }

    if (loading || status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex items-center space-x-2">
                    <span>Loading...</span>
                </div>
            </div>
        )
    }

    if (!session?.user) {
        return null
    }



    return (
        <div className="min-h-screen p-8 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-[#fafafa] dark:bg-[#0a0a0a] text-black dark:text-white">
            <main className="max-w-6xl mx-auto flex flex-col gap-12">
                <div className='flex items-center justify-between'>
                    <h1 className="text-3xl ml-6 font-bold">Dashboard</h1>
                    <button className='text-lg mr-6 font-medium text-red-500 cursor-pointer hover:underline' onClick={handleSignOut}>logout</button>
                </div>
                {/* Active Tunnels */}
                <section className='p-6'><UserSummaryCards /></section>

                <section><ActiveTunnelsTable /></section>

                {/* Request Logs */}
                <section>
                    <RecentRequestLogs />
                </section>

                {/* Stats / Info */}
                {/* <section>
                    <h2 className="text-xl font-semibold mb-4">Your Info</h2>
                    <div className="rounded-xl border border-black/[.08] dark:border-white/[.1] bg-white dark:bg-[#111] p-6 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <Globe size={18} />
                            <p className="text-sm">
                                Logged in as <strong>{session?.user?.email ?? 'Anonymous'}</strong>
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <BarChart size={18} />
                            <p className="text-sm">Total tunnels: {tunnels.length}</p>
                        </div>
                    </div>
                </section> */}
            </main>
        </div>
    );
}