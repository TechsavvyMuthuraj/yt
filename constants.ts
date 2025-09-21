
import type { ReportReason } from './types';

export const REPORT_REASONS: ReportReason[] = [
  { id: 'spam', label: 'Spam or misleading' },
  { id: 'harassment', label: 'Harassment or cyberbullying' },
  { id: 'impersonation', label: 'Impersonation' },
  { id: 'hate_speech', label: 'Hate speech' },
  { id: 'child_safety', label: 'Child endangerment' },
  { id: 'violent_threats', label: 'Violent threats' },
  { id: 'copyright', label: 'Copyright infringement' },
  { id: 'privacy', label: 'Privacy violation' },
];
