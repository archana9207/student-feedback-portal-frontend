import { useNavigate, Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createFeedback } from '../api/feedback';
import { FeedbackForm } from '../components/forms/FeedbackForm';
import { toast } from 'sonner';
import { ArrowLeft, MessageSquarePlus } from 'lucide-react';

export default function CreateFeedback() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
      toast.success('Feedback submitted successfully!');
      navigate('/');
    },
    onError: () => {
      toast.error('Failed to submit feedback. Please try again.');
    },
  });

  return (
    <div className="page-container max-w-2xl">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-ocean-400 transition-colors mb-6 text-sm animate-fade-up">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="flex items-center gap-3 mb-8 animate-fade-up delay-100">
        <div className="w-10 h-10 rounded-xl bg-ocean-500/20 border border-ocean-500/30 flex items-center justify-center">
          <MessageSquarePlus className="w-5 h-5 text-ocean-400" />
        </div>
        <div>
          <h1 className="section-title">Share Your Feedback</h1>
          <p className="text-slate-400 text-sm">Your voice helps improve the experience for everyone</p>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8 animate-fade-up delay-200">
        <FeedbackForm
          onSubmit={(data) => mutation.mutate(data)}
          isSubmitting={mutation.isPending}
        />
      </div>
    </div>
  );
}