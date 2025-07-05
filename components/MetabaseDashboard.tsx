'use client';

import { useEffect, useState } from 'react';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';

interface MetabaseDashboardProps {
    userId: string;
}

export default function MetabaseDashboard({ userId }: MetabaseDashboardProps) {
    const [iframeUrl, setIframeUrl] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>('');

    const fetchDashboardUrl = async () => {
        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/metabase/dashboard', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId }),
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch dashboard: ${response.statusText}`);
            }

            const data = await response.json();
            setIframeUrl(data.iframeUrl);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchDashboardUrl();
        }
    }, [userId]);

    const handleRefresh = () => {
        fetchDashboardUrl();
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96 bg-white rounded-lg shadow-sm border">
                <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-96 bg-white rounded-lg shadow-sm border">
                <div className="text-center">
                    <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-4" />
                    <p className="text-red-600 mb-4">{error}</p>
                    <button
                        onClick={handleRefresh}
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-900">Analytics Dashboard</h2>
                <button
                    onClick={handleRefresh}
                    className="inline-flex items-center px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                >
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Refresh
                </button>
            </div>

            <div className="relative">
                <iframe
                    src={iframeUrl}
                    className="w-full h-[800px] border-0"
                    title="Metabase Dashboard"
                    sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                    loading="lazy"
                    onLoad={() => setIsLoading(false)}
                    onError={() => setError('Failed to load dashboard content')}
                />
            </div>
        </div>
    );
}
