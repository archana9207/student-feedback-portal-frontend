import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import DashboardPage from './pages/Dashboard';
import FeedbackFormPage from './components/forms/FeedbackForm';
import FeedbackDetailPage from './pages/FeedbackDetailPage';
import Layout from './components/layout';
import { Feedback } from './types';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout><DashboardPage /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/feedback/new" element={
            <ProtectedRoute>
              <Layout><FeedbackFormPage onSubmit={function (data: Partial<Feedback>): void {
                throw new Error('Function not implemented.');
              } } /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/feedback/:id" element={
            <ProtectedRoute>
              <Layout><FeedbackDetailPage /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/feedback/:id/edit" element={
            <ProtectedRoute>
              <Layout><FeedbackFormPage onSubmit={function (data: Partial<Feedback>): void {
                throw new Error('Function not implemented.');
              } } /></Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}