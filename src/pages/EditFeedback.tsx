import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFeedback, updateFeedback } from '@/services/feedback.service';
import FeedbackForm from '../components/forms/FeedbackForm';
import { toast } from '@/utils/toast';
import { ArrowLeft, PencilLine, Loader2 } from 'lucide-react';
import type { Feedback } from '../types';

export default function EditFeedback() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const feedbackId = Number(id);

  const { data: feedback, isLoading, error } = useQuery({
    queryKey: ['feedback', feedbackId],
    queryFn: () => getFeedback(feedbackId),
    enabled: !!feedbackId,
  });

  const mutation = useMutation({
    mutationFn: (data: Partial<Feedback>) => updateFeedback(feedbackId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
      queryClient.invalidateQueries({ queryKey: ['feedback', feedbackId] });
      toast.success('Feedback updated successfully!');
      navigate('/');
    },
    onError: () => toast.error('Failed to update feedback.'),
  });

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
      </div>
    );
  }

  if (error || !feedback) {
    return (
      <div className="page-container text-center">
        <p className="text-red-400 mb-4">Feedback not found or access denied.</p>
        <Link to="/" className="btn-secondary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Go back
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container max-w-2xl">
      <Link
        to="/"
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
          onSubmit={(data: Partial<Feedback>) => mutation.mutate(data)}
          isSubmitting={mutation.isPending}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}