import { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, MessageSquarePlus, LayoutDashboard, GraduationCap, UserCircle } from 'lucide-react';

export default function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-slate-700/20 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/dashboard" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-colors">
                <GraduationCap className="w-5 h-5 text-slate-950" />
              </div>
              <span className="font-display font-bold text-lg text-slate-100 hidden sm:block">
                FeedbackPortal
              </span>
            </Link>

            {/* Nav links */}
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive('/dashboard')
                    ? 'bg-slate-700 text-slate-100'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>

              <Link
                to="/feedback/new"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all text-sm font-semibold"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span className="hidden sm:inline">New Feedback</span>
              </Link>

              {/* User menu */}
              <div className="flex items-center gap-1 ml-2 pl-4 border-l border-slate-700">
                {/* Avatar / Profile link */}
                <Link
                  to="/profile"
                  title={`Profile · ${user?.username}`}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-xl transition-all ${
                    isActive('/profile')
                      ? 'bg-amber-500/15 ring-1 ring-amber-500/40'
                      : 'hover:bg-slate-800'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    isActive('/profile')
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-700 text-slate-300'
                  }`}>
                    {user?.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-sm text-slate-400 hidden md:block">{user?.username}</span>
                  <UserCircle className={`w-3.5 h-3.5 hidden md:block ${isActive('/profile') ? 'text-amber-400' : 'text-slate-600'}`} />
                </Link>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-all"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}