import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { feedbackApi } from '@/services/feedback.service';
import { Feedback, FeedbackCategory, FeedbackStatus } from '../types';
import FeedbackCard from '../components/FeedbackCard';
import { MessageSquarePlus, Search, Filter, AlertCircle, Inbox, CheckCircle2, Clock, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<FeedbackCategory | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<FeedbackStatus | 'all'>('all');

  const fetchFeedbacks = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await feedbackApi.list();
      setFeedbacks(data);
    } catch {
      setError('Failed to load feedback. Make sure the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchFeedbacks(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this feedback?')) return;
    try {
      await feedbackApi.delete(id);
      setFeedbacks((prev) => prev.filter((f) => f.id !== id));
    } catch {
      alert('Failed to delete. Please try again.');
    }
  };

  const filtered = feedbacks.filter((f) => {
    const matchSearch = f.subject.toLowerCase().includes(search.toLowerCase()) ||
      f.message.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === 'all' || f.category === filterCategory;
    const matchStatus = filterStatus === 'all' || f.status === filterStatus;
    return matchSearch && matchCategory && matchStatus;
  });

  // Stats
  const stats = {
    total: feedbacks.length,
    pending: feedbacks.filter((f) => f.status === 'pending').length,
    resolved: feedbacks.filter((f) => f.status === 'resolved').length,
    avgRating: feedbacks.length
      ? (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1)
      : '—',
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-100">
            Hello, {user?.username} 👋
          </h1>
          <p className="text-slate-400 mt-1">Manage and track your feedback submissions</p>
        </div>
        <Link to="/feedback/new" className="btn-primary flex items-center gap-2 self-start">
          <MessageSquarePlus className="w-4 h-4" />
          New Feedback
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total, icon: BarChart3, color: 'text-slate-300' },
          { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-yellow-400' },
          { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'text-green-400' },
          { label: 'Avg Rating', value: stats.avgRating, icon: null, color: 'text-amber-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass-card p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
              {Icon && <Icon className={`w-4 h-4 ${color}`} />}
            </div>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search feedback..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as any)}
                className="input-field pl-9 pr-8 appearance-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="academic">Academic</option>
                <option value="facilities">Facilities</option>
                <option value="administration">Administration</option>
                <option value="extracurricular">Extracurricular</option>
                <option value="other">Other</option>
              </select>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="input-field appearance-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="reviewed">Reviewed</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400">Loading your feedback...</p>
        </div>
      ) : error ? (
        <div className="glass-card p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">{error}</p>
          <button onClick={fetchFeedbacks} className="btn-secondary mt-4">
            Try Again
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Inbox className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">
            {feedbacks.length === 0 ? 'No feedback yet' : 'No results found'}
          </p>
          <p className="text-slate-500 text-sm mt-1">
            {feedbacks.length === 0
              ? 'Submit your first feedback to get started'
              : 'Try adjusting your search or filters'}
          </p>
          {feedbacks.length === 0 && (
            <Link to="/feedback/new" className="btn-primary inline-flex items-center gap-2 mt-5">
              <MessageSquarePlus className="w-4 h-4" />
              Submit Feedback
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((fb) => (
            <FeedbackCard key={fb.id} feedback={fb} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}