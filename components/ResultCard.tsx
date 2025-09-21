
import React from 'react';
import type { ReportResult } from '../types';
import { Spinner } from './Spinner';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { WarningIcon } from './icons/WarningIcon';

interface ResultCardProps {
    result: ReportResult;
}

const StatusIndicator: React.FC<{ status: ReportResult['status'] }> = ({ status }) => {
    switch (status) {
        case 'pending':
            return <span className="text-xs font-medium text-gray-400">Pending</span>;
        case 'generating':
            return (
                <div className="flex items-center text-xs font-medium text-cyan-400">
                    <Spinner className="w-4 h-4 mr-2" />
                    Generating...
                </div>
            );
        case 'success':
            return (
                <div className="flex items-center text-xs font-medium text-green-400">
                    <CheckCircleIcon className="w-4 h-4 mr-2" />
                    Success
                </div>
            );
        case 'error':
             return (
                <div className="flex items-center text-xs font-medium text-red-400">
                    <WarningIcon className="w-4 h-4 mr-2" />
                    Error
                </div>
            );
        default:
            return null;
    }
};

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
    const { url, reason, justification, status, error } = result;

    const borderColor = {
        pending: 'border-gray-700',
        generating: 'border-cyan-500',
        success: 'border-green-600',
        error: 'border-red-600',
    }[status];

    return (
        <div className={`bg-gray-800 p-5 rounded-lg border-l-4 ${borderColor} shadow-md transition-all duration-300`}>
            <div className="flex justify-between items-start mb-3">
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-cyan-400 truncate" title={url}>{url}</p>
                    <p className="text-xs text-gray-400 mt-1">{reason}</p>
                </div>
                <div className="ml-4 flex-shrink-0">
                    <StatusIndicator status={status} />
                </div>
            </div>
            
            {status === 'success' && (
                <div className="bg-gray-900/50 p-3 rounded-md">
                    <p className="text-sm text-gray-300 whitespace-pre-wrap">{justification}</p>
                </div>
            )}
            
            {status === 'error' && (
                 <div className="bg-red-900/50 p-3 rounded-md">
                    <p className="text-sm text-red-300">{error}</p>
                </div>
            )}
        </div>
    );
};
