import { toast as sonnerToast } from 'sonner';

// Re-export as a named `toast` object matching usage:
// toast.success('...'), toast.error('...'), toast.info('...')
export const toast = {
  success: (message: string) => sonnerToast.success(message),
  error: (message: string) => sonnerToast.error(message),
  info: (message: string) => sonnerToast.info(message),
  warning: (message: string) => sonnerToast.warning(message),
  loading: (message: string) => sonnerToast.loading(message),
  dismiss: (id?: string | number) => sonnerToast.dismiss(id),
};