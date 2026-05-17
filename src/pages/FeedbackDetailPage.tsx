import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { feedbackApi } from '@/services/feedback.service';
import { Feedback } from '../types';
import StarRating from '../components/StarRating';
import { ArrowLeft, Edit2, Trash2, Calendar, Tag, Activity, Loader2 } from 'lucide-react';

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

export default function FeedbackDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      feedbackApi.get(Number(id)).then(setFeedback).catch(() => {
        setError('Feedback not found or you do not have permission to view it.');
      }).finally(() => setIsLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (!feedback || !confirm('Delete this feedback? This cannot be undone.')) return;
    setIsDeleting(true);
    try {
      await feedbackApi.delete(feedback.id);
      navigate('/dashboard');
    } catch {
      alert('Failed to delete. Please try again.');
      setIsDeleting(false);
    }
  };

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error || !feedback) return (
    <div className="glass-card p-10 text-center max-w-lg mx-auto">
      <p className="text-slate-300">{error || 'Feedback not found.'}</p>
      <Link to="/dashboard" className="btn-secondary inline-flex items-center gap-2 mt-5">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
    </div>
  );

  const created = new Date(feedback.created_at).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
  const updated = new Date(feedback.updated_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <div className="max-w-2xl mx-auto animate-slide-up space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-2xl font-bold text-slate-100 flex-1 truncate">
          Feedback Details
        </h1>
        <div className="flex gap-2">
          <Link
            to={`/feedback/${feedback.id}/edit`}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-medium transition-all"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium border border-red-500/20 transition-all disabled:opacity-50"
          >
            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            Delete
          </button>
        </div>
      </div>

      {/* Main card */}
      <div className="glass-card p-8 space-y-6">
        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <span className={`badge border ${categoryColors[feedback.category]}`}>
            <Tag className="w-3 h-3 mr-1.5" />
            {feedback.category}
          </span>
          <span className={`badge border ${statusColors[feedback.status]}`}>
            <Activity className="w-3 h-3 mr-1.5" />
            {feedback.status}
          </span>
        </div>

        {/* Subject */}
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-100 leading-tight">
            {feedback.subject}
          </h2>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-3 py-4 border-y border-slate-700/50">
          <StarRating value={feedback.rating} readonly size="md" />
          <span className="text-slate-300 font-medium">{feedback.rating}.0 / 5.0</span>
        </div>

        {/* Message */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Message</p>
          <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{feedback.message}</p>
        </div>

        {/* Timestamps */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-700/50">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="w-4 h-4" />
            <span>Submitted: <span className="text-slate-400">{created}</span></span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="w-4 h-4" />
            <span>Updated: <span className="text-slate-400">{updated}</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}