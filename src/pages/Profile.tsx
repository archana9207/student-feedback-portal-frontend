import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { authApi } from '../services/auth.service';
import { useAuth } from '../context/AuthContext';
import { toast } from '../utils/toast';
import {
  User,
  Mail,
  AtSign,
  Save,
  Loader2,
  Shield,
  BookOpen,
  MessageSquare,
  Star,
  CheckCircle2,
  Clock,
  Edit3,
  X,
} from 'lucide-react';
import { getFeedbacks } from '../services/feedback.service';
import type { Feedback } from '../types';

const schema = z.object({
  first_name: z.string().max(50, 'Max 50 characters').optional(),
  last_name: z.string().max(50, 'Max 50 characters').optional(),
  email: z.string().email('Enter a valid email address'),
});

type FormData = z.infer<typeof schema>;

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (user) {
      reset({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email,
      });
    }
  }, [user, reset]);

  useEffect(() => {
    getFeedbacks()
      .then(setFeedbacks)
      .catch(() => {})
      .finally(() => setLoadingStats(false));
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      const updated = await authApi.updateProfile(data);
      setUser(updated);
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch {
      toast.error('Failed to update profile. Please try again.');
    }
  };

  const handleCancel = () => {
    reset({
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
    });
    setIsEditing(false);
  };

  const stats = {
    total: feedbacks.length,
    pending: feedbacks.filter((f) => f.status === 'pending').length,
    resolved: feedbacks.filter((f) => f.status === 'resolved').length,
    avgRating:
      feedbacks.length > 0
        ? (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1)
        : '—',
  };

  const initials =
    user?.first_name && user?.last_name
      ? `${user.first_name[0]}${user.last_name[0]}`.toUpperCase()
      : user?.username?.[0]?.toUpperCase() || 'U';

  const displayName =
    user?.first_name && user?.last_name
      ? `${user.first_name} ${user.last_name}`
      : user?.username || '';

  const categoryBreakdown = feedbacks.reduce<Record<string, number>>((acc, f) => {
    acc[f.category] = (acc[f.category] || 0) + 1;
    return acc;
  }, {});

  const topCategory =
    Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">

      {/* ── Hero card ── */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-sm">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-slate-700/30 rounded-full blur-2xl pointer-events-none" />

        <div className="relative p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-3xl font-bold text-slate-950 shadow-lg shadow-amber-500/20">
              {initials}
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-900" title="Active" />
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold text-slate-100">{displayName}</h1>
            <p className="text-slate-400 text-sm mt-0.5">@{user?.username}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-medium">
                <Shield className="w-3 h-3" />
                Student
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700/60 border border-slate-600/40 text-slate-400 text-xs">
                <Mail className="w-3 h-3" />
                {user?.email}
              </span>
            </div>
          </div>

          {/* Edit toggle */}
          <button
            onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
            className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              isEditing
                ? 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                : 'bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-400'
            }`}
          >
            {isEditing ? (
              <><X className="w-4 h-4" /> Cancel</>
            ) : (
              <><Edit3 className="w-4 h-4" /> Edit Profile</>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Left: form + category chart ── */}
        <div className="lg:col-span-2 space-y-6">

          {/* Account info form */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
                <User className="w-4 h-4 text-amber-400" />
              </div>
              <h2 className="font-semibold text-slate-200">Account Information</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Username */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input
                    value={user?.username || ''}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-500 text-sm cursor-not-allowed opacity-60"
                  />
                </div>
                <p className="text-slate-600 text-xs mt-1.5">Username cannot be changed</p>
              </div>

              {/* Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    First Name
                  </label>
                  <input
                    {...register('first_name')}
                    disabled={!isEditing}
                    placeholder="First name"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all ${
                      isEditing
                        ? 'bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30'
                        : 'bg-slate-800/40 border-slate-700/40 text-slate-400 cursor-default'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Last Name
                  </label>
                  <input
                    {...register('last_name')}
                    disabled={!isEditing}
                    placeholder="Last name"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all ${
                      isEditing
                        ? 'bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30'
                        : 'bg-slate-800/40 border-slate-700/40 text-slate-400 cursor-default'
                    }`}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input
                    {...register('email')}
                    type="email"
                    disabled={!isEditing}
                    placeholder="you@university.edu"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all ${
                      isEditing
                        ? 'bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30'
                        : 'bg-slate-800/40 border-slate-700/40 text-slate-400 cursor-default'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>
                )}
              </div>

              {/* Save / Cancel */}
              {isEditing && (
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || !isDirty}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 text-sm font-semibold transition-all"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                    ) : (
                      <><Save className="w-4 h-4" /> Save Changes</>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm font-medium transition-all"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Category breakdown — only shown if user has feedback */}
          {!loadingStats && feedbacks.length > 0 && (
            <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-sm p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                </div>
                <h2 className="font-semibold text-slate-200">Feedback by Category</h2>
              </div>
              <div className="space-y-3">
                {Object.entries(categoryBreakdown)
                  .sort((a, b) => b[1] - a[1])
                  .map(([cat, count]) => {
                    const pct = Math.round((count / feedbacks.length) * 100);
                    return (
                      <div key={cat}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm text-slate-300 capitalize">{cat}</span>
                          <span className="text-xs text-slate-500">{count} · {pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>

        {/* ── Right: stats + quick info ── */}
        <div className="space-y-4">
          {/* Stats */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-amber-400" />
              </div>
              <h2 className="font-semibold text-slate-200">Your Activity</h2>
            </div>

            {loadingStats ? (
              <div className="flex justify-center py-6">
                <Loader2 className="w-6 h-6 animate-spin text-amber-400" />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Total', value: stats.total, icon: MessageSquare, color: 'text-slate-300', bg: 'bg-slate-700/40' },
                  { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
                  { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10' },
                  { label: 'Avg Rating', value: stats.avgRating, icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/10' },
                ].map(({ label, value, icon: Icon, color, bg }) => (
                  <div key={label} className={`${bg} rounded-xl p-4`}>
                    <Icon className={`w-4 h-4 ${color} mb-2`} />
                    <p className={`text-xl font-bold ${color}`}>{value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick info */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-sm p-6 space-y-4">
            <h2 className="font-semibold text-slate-200 text-sm uppercase tracking-wider">Quick Info</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Account type</span>
                <span className="text-amber-400 font-medium">Student</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Status</span>
                <span className="flex items-center gap-1.5 text-green-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  Active
                </span>
              </div>
              {topCategory && (
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Top category</span>
                  <span className="text-slate-300 font-medium capitalize">{topCategory}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Feedbacks</span>
                <span className="text-slate-300 font-medium">{stats.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}