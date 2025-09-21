
export interface ReportReason {
  id: string;
  label: string;
}

export type ReportStatus = 'pending' | 'generating' | 'success' | 'error';

export interface ReportResult {
  id: string;
  url: string;
  reason: string;
  justification: string;
  status: ReportStatus;
  error?: string;
}
