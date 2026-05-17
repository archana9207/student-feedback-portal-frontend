import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  LayoutDashboard,
  User2,
  LogOut,
  PlusCircle,
  MessageSquareHeart,
} from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-ocean-500/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-ocean-500/20 border border-ocean-500/30 flex items-center justify-center group-hover:bg-ocean-500/30 transition-all duration-200">
              <GraduationCap className="w-4 h-4 text-ocean-400" />
            </div>
            <span className="font-display text-lg font-bold text-slate-100">
              Edu<span className="text-ocean-400">Feed</span>
            </span>
          </Link>

          {/* Nav links */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                className={cn('nav-link', isActive('/') && 'text-ocean-400 bg-ocean-500/10')}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                to="/create"
                className={cn('nav-link', isActive('/create') && 'text-ocean-400 bg-ocean-500/10')}
              >
                <PlusCircle className="w-4 h-4" />
                New Feedback
              </Link>
            </div>
          )}

          {/* Right section */}
          {user && (
            <div className="flex items-center gap-2">
              {/* User info */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-slate-700/30">
                <div className="w-6 h-6 rounded-full bg-ocean-500/20 border border-ocean-500/30 flex items-center justify-center">
                  <MessageSquareHeart className="w-3 h-3 text-ocean-400" />
                </div>
                <span className="text-sm text-slate-300 font-medium">
                  {user.first_name || user.username}
                </span>
              </div>

              <Link
                to="/profile"
                className={cn(
                  'p-2 rounded-xl text-slate-400 hover:text-ocean-400 hover:bg-ocean-500/10 transition-all duration-200',
                  isActive('/profile') && 'text-ocean-400 bg-ocean-500/10'
                )}
                title="Profile"
              >
                <User2 className="w-4 h-4" />
              </Link>

              <button
                onClick={logout}
                className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
