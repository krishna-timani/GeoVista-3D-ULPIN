import React from 'react';
import {
  Layers,
  ShieldCheck,
  Compass,
  LogOut,
} from 'lucide-react';

interface NavbarProps {
  currentTab: 'public' | 'officer' | 'scenarios';

  setCurrentTab: (
    tab: 'public' | 'officer' | 'scenarios'
  ) => void;

  onPublicLogout: () => void;
  onOfficerLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  onPublicLogout,
  onOfficerLogout,
}) => {

  const isPublic = currentTab === 'public';
  const isOfficer = currentTab === 'officer';

  const handlePublicPortal = () => {
    localStorage.setItem(
      'geovista_active_portal',
      'public'
    );

    setCurrentTab('public');
  };

  const handleOfficerPortal = () => {
    localStorage.setItem(
      'geovista_active_portal',
      'officer'
    );

    setCurrentTab('officer');
  };

  const handleLogout = () => {
    const confirmed = window.confirm(
      `Are you sure you want to logout from the ${
        isOfficer ? 'Officer' : 'Public'
      } Portal?`
    );

    if (!confirmed) {
      return;
    }

    if (isOfficer) {
      localStorage.removeItem(
        'geovista_officer_logged_in'
      );

      localStorage.removeItem(
        'geovista_officer_username'
      );

      localStorage.removeItem(
        'geovista_officer_token'
      );

      localStorage.removeItem(
        'geovista_officer_role'
      );

      localStorage.removeItem(
        'geovista_active_portal'
      );

      onOfficerLogout();

      return;
    }

    if (isPublic) {
      localStorage.removeItem(
        'geovista_public_logged_in'
      );

      localStorage.removeItem(
        'geovista_public_username'
      );

      localStorage.removeItem(
        'geovista_public_token'
      );

      localStorage.removeItem(
        'geovista_public_role'
      );

      localStorage.removeItem(
        'geovista_active_portal'
      );

      onPublicLogout();
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">

      {/* TOP STRIPE */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-white to-green-600" />

      <div className="max-w-7xl mx-auto px-4">

        <div className="h-16 flex items-center justify-between">

          {/* BRAND */}
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">

              <Layers
                size={21}
                className="text-white"
              />

            </div>

            <div>

              <h1 className="text-lg font-extrabold text-slate-900 tracking-tight">
                GeoVISTA
              </h1>

              <p className="text-[10px] font-medium text-slate-400">
                3D ULPIN & Vertical Cadastre
              </p>

            </div>

          </div>

          {/* NAVIGATION */}
          <nav className="flex items-center gap-1">

            {/* PUBLIC PORTAL */}
            <button
              type="button"
              onClick={handlePublicPortal}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${
                isPublic
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Compass size={17} />
              Public Portal
            </button>

            {/* OFFICER PORTAL */}
            <button
              type="button"
              onClick={handleOfficerPortal}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${
                isOfficer
                  ? 'bg-blue-50 text-blue-800'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck size={17} />
              Officer Portal
            </button>

            {/* SCENARIOS */}
            <button
              type="button"
              onClick={() => setCurrentTab('scenarios')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                currentTab === 'scenarios'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Demo Scenarios
            </button>

            {/* LOGOUT */}
            {(isPublic || isOfficer) && (
              <button
                type="button"
                onClick={handleLogout}
                className="ml-2 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition"
              >
                <LogOut size={17} />
                Logout
              </button>
            )}

          </nav>

        </div>

      </div>

    </header>
  );
};

export default Navbar;