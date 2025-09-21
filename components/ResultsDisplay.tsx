
import React from 'react';
import type { ReportResult } from '../types';
import { ResultCard } from './ResultCard';

interface ResultsDisplayProps {
    results: ReportResult[];
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
    if (results.length === 0) {
        return null;
    }

    return (
        <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4 text-center text-gray-300">Generated Reports</h2>
            <div className="space-y-4">
                {results.map((result) => (
                    <ResultCard key={result.id} result={result} />
                ))}
            </div>
        </div>
    );
};
