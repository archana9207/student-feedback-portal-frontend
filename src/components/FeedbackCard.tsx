import { Link } from 'react-router-dom';
import { Feedback } from '../types';
import StarRating from './StarRating';
import { Calendar, ChevronRight, Trash2 } from 'lucide-react';

interface FeedbackCardProps {
  feedback: Feedback;
  onDelete: (id: number) => void;
}

const categoryColors: Record<string, string> = {
  academic: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  facilities: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  administration: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  extracurricular: 'bg-green-500/20 text-green-400 border-green-500/30',
  other: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  reviewed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
};

export default function FeedbackCard({ feedback, onDelete }: FeedbackCardProps) {
  const formatted = new Date(feedback.created_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="glass-card p-5 hover:border-slate-600/60 transition-all duration-200 animate-slide-up group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`badge border ${categoryColors[feedback.category]}`}>
              {feedback.category}
            </span>
            <span className={`badge border ${statusColors[feedback.status]}`}>
              {feedback.status}
            </span>
          </div>

          {/* Subject */}
          <h3 className="font-semibold text-slate-100 text-base mb-1 truncate">{feedback.subject}</h3>

          {/* Message preview */}
          <p className="text-slate-400 text-sm line-clamp-2 mb-3">{feedback.message}</p>

          {/* Footer */}
          <div className="flex items-center gap-4">
            <StarRating value={feedback.rating} readonly size="sm" />
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              {formatted}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 shrink-0">
          <Link
            to={`/feedback/${feedback.id}`}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </Link>
          <button
            onClick={() => onDelete(feedback.id)}
            className="p-2 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}