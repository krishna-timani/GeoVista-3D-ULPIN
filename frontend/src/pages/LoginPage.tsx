import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
  onOfficerLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLogin,
  onOfficerLogin,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
          portal: 'public',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || 'Invalid public user credentials'
        );
      }

      localStorage.setItem(
        'geovista_public_logged_in',
        'true'
      );

      localStorage.setItem(
        'geovista_public_username',
        data.username
      );

      localStorage.setItem(
        'geovista_public_token',
        data.access_token
      );

      localStorage.setItem(
        'geovista_public_role',
        data.role
      );

      localStorage.setItem(
        'geovista_active_portal',
        'public'
      );

      onLogin();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to login. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* BRANDING */}
        <div className="text-center mb-8">

          <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-700 flex items-center justify-center shadow-lg">

            <svg
              className="w-9 h-9 text-emerald-100"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M12 2L4 6v5c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V6l-8-4z"
              />

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M8 12h8M12 8v8"
              />
            </svg>

          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 tracking-tight">
            GeoVISTA
          </h1>

          <p className="mt-1 text-sm font-medium text-slate-500">
            3D ULPIN & Vertical Cadastre Mapping
          </p>

          <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            Public Portal
          </div>

        </div>

        {/* LOGIN CARD */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8">

          <div className="mb-7">

            <h2 className="text-xl font-bold text-slate-900">
              Public User Sign In
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Sign in to access the GeoVISTA Public Portal.
            </p>

          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            {/* USERNAME */}
            <div>

              <label
                htmlFor="public-username"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Username
              </label>

              <input
                id="public-username"
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                placeholder="Enter username"
                autoComplete="username"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder-slate-400 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />

            </div>

            {/* PASSWORD */}
            <div>

              <label
                htmlFor="public-password"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Password
              </label>

              <input
                id="public-password"
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter password"
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder-slate-400 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />

            </div>

            {/* ERROR */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <p className="text-sm font-medium text-red-700">
                  {error}
                </p>
              </div>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-semibold text-sm shadow-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Signing in...'
                : 'Sign In to Public Portal'}
            </button>

          </form>

          {/* PORTAL SWITCH */}
          <div className="mt-7 pt-6 border-t border-slate-100 text-center">

            <p className="text-sm text-slate-500">
              Are you an authorized officer?
            </p>

            <button
              type="button"
              onClick={onOfficerLogin}
              className="mt-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition"
            >
              Login to Officer Portal →
            </button>

          </div>

        </div>

        {/* FOOTER */}
        <div className="mt-6 text-center">

          <p className="text-xs text-slate-400">
            Smart India Hackathon 2026 • PS26011
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Ministry of Rural Development • Department of Land Resources
          </p>

        </div>

      </div>
    </div>
  );
};

export default LoginPage;