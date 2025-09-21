
import React, { useState } from 'react';
import { REPORT_REASONS } from '../constants';
import { Spinner } from './Spinner';

interface ReportFormProps {
    onSubmit: (channelUrls: string, reasonId: string) => void;
    isLoading: boolean;
}

export const ReportForm: React.FC<ReportFormProps> = ({ onSubmit, isLoading }) => {
    const [channelUrls, setChannelUrls] = useState<string>('');
    const [reasonId, setReasonId] = useState<string>(REPORT_REASONS[0].id);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(channelUrls, reasonId);
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-gray-800 rounded-lg shadow-lg border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <label htmlFor="channelUrls" className="block text-sm font-medium text-gray-300 mb-2">
                        YouTube Channel URLs (one per line)
                    </label>
                    <textarea
                        id="channelUrls"
                        value={channelUrls}
                        onChange={(e) => setChannelUrls(e.target.value)}
                        placeholder="https://www.youtube.com/channel/...\nhttps://www.youtube.com/@channelname..."
                        rows={8}
                        className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-150 ease-in-out"
                        disabled={isLoading}
                    />
                </div>
                <div>
                    <label htmlFor="reportReason" className="block text-sm font-medium text-gray-300 mb-2">
                        Reason for Reporting
                    </label>
                    <select
                        id="reportReason"
                        value={reasonId}
                        onChange={(e) => setReasonId(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-150 ease-in-out"
                        disabled={isLoading}
                    >
                        {REPORT_REASONS.map((reason) => (
                            <option key={reason.id} value={reason.id}>
                                {reason.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="mt-6">
                <button
                    type="submit"
                    className="w-full flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition duration-150 ease-in-out shadow-md"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <Spinner className="w-5 h-5 mr-3" />
                            Generating...
                        </>
                    ) : (
                        'Generate Report Justifications'
                    )}
                </button>
            </div>
        </form>
    );
};
