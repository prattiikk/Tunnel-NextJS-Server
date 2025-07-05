// app/dashboard/page.tsx
import { Suspense } from 'react';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/authOptions'; // Adjust path to your auth config
import MetabaseDashboard from '@/components/MetabaseDashboard';
import DashboardSkeleton from '@/components/DashboardSkeleton';

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect('/login');
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600 mt-2">
                        Welcome back, {session.user.name || session.user.email}
                    </p>
                </div>

                <Suspense fallback={<DashboardSkeleton />}>
                    <MetabaseDashboard userId={session.user.id} />
                </Suspense>
            </div>
        </div>
    );
}
