import React, { useState } from 'react';

interface OfficerLoginPageProps {
  onLogin: () => void;
  onPublicLogin: () => void;
}

export const OfficerLoginPage: React.FC<OfficerLoginPageProps> = ({
  onLogin,
  onPublicLogin,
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
          portal: 'officer',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || 'Invalid officer credentials'
        );
      }

      // OFFICER SESSION
      localStorage.setItem(
        'geovista_officer_logged_in',
        'true'
      );

      localStorage.setItem(
        'geovista_officer_username',
        data.username
      );

      localStorage.setItem(
        'geovista_officer_token',
        data.access_token
      );

      localStorage.setItem(
        'geovista_officer_role',
        data.role
      );

      localStorage.setItem(
        'geovista_active_portal',
        'officer'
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

          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-900 flex items-center justify-center shadow-lg">

            <svg
              className="w-9 h-9 text-blue-300"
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
                d="M9 12l2 2 4-4"
              />
            </svg>

          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 tracking-tight">
            GeoVISTA
          </h1>

          <p className="mt-1 text-sm font-medium text-slate-500">
            3D ULPIN & Vertical Cadastre Mapping
          </p>

          <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-800">
            Officer Portal
          </div>

        </div>

        {/* LOGIN CARD */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8">

          <div className="mb-7">

            <h2 className="text-xl font-bold text-slate-900">
              Officer Sign In
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Sign in to access the Officer Verification Workbench.
            </p>

          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            {/* OFFICER ID */}
            <div>

              <label
                htmlFor="officer-username"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Officer ID
              </label>

              <input
                id="officer-username"
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                placeholder="Enter officer ID"
                autoComplete="username"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder-slate-400 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

            </div>

            {/* PASSWORD */}
            <div>

              <label
                htmlFor="officer-password"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Password
              </label>

              <input
                id="officer-password"
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder-slate-400 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
              className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-800 active:bg-blue-950 text-white font-semibold text-sm shadow-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Authenticating...'
                : 'Sign In as Officer'}
            </button>

          </form>

          {/* PORTAL SWITCH */}
          <div className="mt-7 pt-6 border-t border-slate-100 text-center">

            <p className="text-sm text-slate-500">
              Are you a public user?
            </p>

            <button
              type="button"
              onClick={onPublicLogin}
              className="mt-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900 transition"
            >
              Login to Public Portal →
            </button>

          </div>

          {/* SECURITY NOTICE */}
          <div className="mt-6 pt-5 border-t border-slate-100">

            <div className="flex items-start gap-3">

              <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">

                <svg
                  className="w-4 h-4 text-blue-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v2h8z"
                  />
                </svg>

              </div>

              <div>

                <p className="text-xs font-semibold text-slate-700">
                  Authorized Officer Access
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  This portal is restricted to authorized
                  inspection and verification personnel.
                </p>

              </div>

            </div>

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

export default OfficerLoginPage;