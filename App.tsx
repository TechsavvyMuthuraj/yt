
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ReportForm } from './components/ReportForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { generateReportJustification } from './services/geminiService';
import type { ReportResult } from './types';
import { REPORT_REASONS } from './constants';

const App: React.FC = () => {
    const [results, setResults] = useState<ReportResult[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateReports = useCallback(async (channelUrls: string, reasonId: string) => {
        const urls = channelUrls.split('\n').map(url => url.trim()).filter(url => url.length > 0);
        if (urls.length === 0) {
            setError("Please enter at least one YouTube channel URL.");
            return;
        }

        setError(null);
        setIsLoading(true);
        
        const reasonLabel = REPORT_REASONS.find(r => r.id === reasonId)?.label ?? 'Unknown Reason';
        
        const initialResults: ReportResult[] = urls.map((url, index) => ({
            id: `${Date.now()}-${index}`,
            url,
            reason: reasonLabel,
            justification: '',
            status: 'pending',
        }));
        setResults(initialResults);

        // Process URLs sequentially to show progress
        for (let i = 0; i < urls.length; i++) {
            const url = urls[i];
            
            setResults(prevResults => prevResults.map(r => r.url === url ? { ...r, status: 'generating' } : r));

            try {
                const justification = await generateReportJustification(url, reasonLabel);
                setResults(prevResults => prevResults.map(r => r.url === url ? { ...r, justification, status: 'success' } : r));
            } catch (e) {
                const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
                setResults(prevResults => prevResults.map(r => r.url === url ? { ...r, status: 'error', error: errorMessage } : r));
            }
        }
        
        setIsLoading(false);
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <p className="text-center text-gray-400 mb-8">
                        Paste a list of YouTube channel URLs, select a report reason, and our AI will generate a detailed justification for each, helping you streamline the reporting process for content that violates community guidelines.
                    </p>
                    <ReportForm onSubmit={handleGenerateReports} isLoading={isLoading} />
                    {error && <div className="mt-4 text-center text-red-400 bg-red-900/50 p-3 rounded-md">{error}</div>}
                    <ResultsDisplay results={results} />
                </div>
            </main>
        </div>
    );
};

export default App;
