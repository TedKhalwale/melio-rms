import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authApi } from '../../services/api';
import { getDefaultRoute } from '../../lib/access';
import BrandLogo from '../../components/common/BrandLogo';
import {
  Lock,
  Mail,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Home
} from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const setupMessage = (location.state as { message?: string } | null)?.message || '';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authApi.login(email, password);
      if (response.data.success && response.data.data) {
        const loggedUser = response.data.data.user;
        login(response.data.data.token, loggedUser);
        navigate(getDefaultRoute(loggedUser));
      } else {
        setError(response.data.message || 'Invalid email or password.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink text-gray-100 flex flex-col justify-between p-4 selection:bg-orange-500 selection:text-white relative overflow-hidden">

      {/* Top Header */}
      <header className="mx-auto w-full max-w-6xl flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3 group">
          <BrandLogo variant="system" className="h-8" />
          <div className="border-l border-white/15 pl-3 text-xs font-semibold text-gray-400">Management System</div>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition"
        >
          <Home size={14} /> Back to Website
        </Link>
      </header>

      {/* Main Login Card */}
      <main className="mx-auto w-full max-w-md my-auto py-8">
        <div className="rounded-2xl border border-white/10 bg-[#1d1716] p-6 sm:p-8 shadow-lg shadow-black/30">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 px-3 py-1 text-xs font-semibold text-orange-400 mb-3">
              <ShieldCheck size={14} /> Authorized Personnel
            </div>
            <h1 className="text-2xl font-serif font-bold text-white tracking-tight">Staff Sign In</h1>
            <p className="mt-1 text-xs text-gray-400">Access Point of Sale, Kitchen Display & Analytics</p>
          </div>

          {setupMessage && !error && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/60 p-3.5 text-xs text-emerald-200">
              <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
              <span>{setupMessage}</span>
            </div>
          )}

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-950/60 p-3.5 text-xs text-red-200">
              <AlertCircle size={16} className="shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Staff Email Address</label>
              <div className="relative flex items-center">
                <Mail size={16} className="absolute left-3.5 text-gray-400 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="e.g. owner@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900/90 border border-white/10 pl-10 pr-3.5 py-3 text-sm text-white placeholder:text-gray-500 focus:border-orange-500 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Password</label>
              <div className="relative flex items-center">
                <Lock size={16} className="absolute left-3.5 text-gray-400 pointer-events-none" />
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900/90 border border-white/10 pl-10 pr-3.5 py-3 text-sm text-white placeholder:text-gray-500 focus:border-orange-500 focus:outline-none transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full flex items-center justify-center gap-2 rounded-full bg-maroon hover:bg-maroon-600 py-3.5 text-sm font-bold text-white transition disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Verifying Credentials...</span>
                </div>
              ) : (
                <>
                  Sign In to Dashboard <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>


        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-6xl py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Melio Management System. All rights reserved.
      </footer>
    </div>
  );
}
