import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { createFeedback } from '../services/feedback.service';
import FeedbackForm from '../components/forms/FeedbackForm';
import { toast } from '../utils/toast';
import { ArrowLeft, MessageSquarePlus } from 'lucide-react';
import type { Feedback } from '../types';

export default function CreateFeedbackPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: Partial<Feedback>) => {
    setIsSubmitting(true);
    try {
      await createFeedback(data as any);
      toast.success('Feedback submitted successfully!');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
          <MessageSquarePlus className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Share Your Feedback</h1>
          <p className="text-slate-400 text-sm">Your voice helps improve the experience for everyone</p>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <FeedbackForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </div>
    </div>
  );
}