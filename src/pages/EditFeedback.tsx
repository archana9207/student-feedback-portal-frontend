import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getFeedback, updateFeedback } from '../services/feedback.service';
import FeedbackForm from '../components/forms/FeedbackForm';
import { toast } from '../utils/toast';
import { ArrowLeft, PencilLine, Loader2 } from 'lucide-react';
import type { Feedback } from '../types';

export default function EditFeedbackPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const feedbackId = Number(id);

  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!feedbackId) return;
    getFeedback(feedbackId)
      .then(setFeedback)
      .catch(() => setError('Feedback not found or access denied.'))
      .finally(() => setIsLoading(false));
  }, [feedbackId]);

  const handleSubmit = async (data: Partial<Feedback>) => {
    setIsSubmitting(true);
    try {
      await updateFeedback(feedbackId, data);
      toast.success('Feedback updated successfully!');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to update feedback.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
      </div>
    );
  }

  if (error || !feedback) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <p className="text-red-400 mb-4">{error || 'Feedback not found.'}</p>
        <Link to="/dashboard" className="btn-secondary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Go back
        </Link>
      </div>
    );
  }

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
          <PencilLine className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Edit Feedback</h1>
          <p className="text-slate-400 text-sm">Update your feedback details below</p>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <FeedbackForm
          defaultValues={{
            subject: feedback.subject,
            category: feedback.category,
            message: feedback.message,
            rating: feedback.rating,
          }}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}