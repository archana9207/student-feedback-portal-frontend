import { Clock, Eye, CheckCircle2 } from 'lucide-react';
type FeedbackStatus = 'Pending' | 'Reviewed' | 'Resolved';

interface StatusBadgeProps {
  status: FeedbackStatus;
}

const config = {
  Pending: {
    className: 'badge-pending',
    icon: Clock,
    label: 'Pending',
  },
  Reviewed: {
    className: 'badge-reviewed',
    icon: Eye,
    label: 'Reviewed',
  },
  Resolved: {
    className: 'badge-resolved',
    icon: CheckCircle2,
    label: 'Resolved',
  },
} as const;

export function StatusBadge({ status }: StatusBadgeProps) {
  const { className, icon: Icon, label } = config[status];
  return (
    <span className={`${className} flex items-center gap-1`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}
