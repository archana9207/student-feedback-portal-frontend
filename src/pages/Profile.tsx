import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { updateProfile } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { User2, Save, Loader2, Shield, Mail, AtSign } from 'lucide-react';

const schema = z.object({
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  email: z.string().email('Enter a valid email'),
});

type FormData = z.infer<typeof schema>;

export default function Profile() {
  const { user, setUser } = useAuth();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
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

  const onSubmit = async (data: FormData) => {
    try {
      const updated = await updateProfile(data);
      setUser(updated);
      toast.success('Profile updated successfully');
    } catch {
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className="page-container max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 animate-fade-up">
        <div className="w-16 h-16 rounded-2xl bg-ocean-500/15 border border-ocean-500/25 flex items-center justify-center">
          <User2 className="w-8 h-8 text-ocean-400" />
        </div>
        <div>
          <h1 className="section-title">{user?.username}</h1>
          <p className="text-slate-400 text-sm flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-ocean-400" />
            Student Account
          </p>
        </div>
      </div>

      {/* Profile form */}
      <div className="glass-card p-6 sm:p-8 animate-fade-up delay-100">
        <h2 className="text-base font-semibold text-slate-200 mb-6 pb-4 border-b border-slate-800">
          Account Information
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username (read-only) */}
          <div>
            <label className="label flex items-center gap-1.5">
              <AtSign className="w-3.5 h-3.5" /> Username
            </label>
            <input
              value={user?.username || ''}
              disabled
              className="input-field opacity-50 cursor-not-allowed"
            />
            <p className="text-slate-600 text-xs mt-1.5">Username cannot be changed</p>
          </div>

          {/* Name row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">First Name</label>
              <input
                {...register('first_name')}
                className="input-field"
                placeholder="First name"
              />
            </div>
            <div>
              <label className="label">Last Name</label>
              <input
                {...register('last_name')}
                className="input-field"
                placeholder="Last name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="label flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Email Address
            </label>
            <input
              {...register('email')}
              type="email"
              className="input-field"
              placeholder="you@university.edu"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex items-center gap-2"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
              ) : (
                <><Save className="w-4 h-4" /> Save Changes</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
