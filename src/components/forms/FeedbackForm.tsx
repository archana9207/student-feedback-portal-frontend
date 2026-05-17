import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import type { Feedback, FeedbackCategory } from '../../types';
import StarRating from '../StarRating';

// Matches exactly what EditFeedback passes as defaultValues
export interface FeedbackFormValues {
  subject: string;
  category: FeedbackCategory;
  message: string;
  rating: number;
}

interface FeedbackFormProps {
  defaultValues?: Partial<FeedbackFormValues>;
  onSubmit: (data: Partial<Feedback>) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

const categories: { value: FeedbackCategory; label: string }[] = [
  { value: 'academic', label: 'Academic' },
  { value: 'facilities', label: 'Facilities' },
  { value: 'administration', label: 'Administration' },
  { value: 'extracurricular', label: 'Extracurricular' },
  { value: 'other', label: 'Other' },
];

export default function FeedbackForm({
  defaultValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Submit Feedback',
}: FeedbackFormProps) {
  const [subject, setSubject] = useState(defaultValues?.subject ?? '');
  const [category, setCategory] = useState<FeedbackCategory>(defaultValues?.category ?? 'academic');
  const [message, setMessage] = useState(defaultValues?.message ?? '');
  const [rating, setRating] = useState(defaultValues?.rating ?? 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ subject, category, message, rating });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Subject */}
      <div>
        <label className="label">
          Subject <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input-field"
          placeholder="Brief summary of your feedback"
          required
          maxLength={200}
        />
      </div>

      {/* Category */}
      <div>
        <label className="label">
          Category <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {categories.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                category === value
                  ? 'bg-amber-500/20 border-amber-500/60 text-amber-400'
                  : 'bg-slate-900/50 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="label">
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input-field resize-none"
          rows={5}
          placeholder="Describe your feedback in detail..."
          required
        />
        <p className="text-xs text-slate-500 mt-1.5">{message.length} characters</p>
      </div>

      {/* Rating */}
      <div>
        <label className="label">
          Rating <span className="text-red-400">*</span>
        </label>
        <div className="flex items-center gap-4">
          <StarRating value={rating} onChange={setRating} size="lg" />
          <span className="text-slate-400 text-sm">{rating} / 5</span>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}