import React from 'react';

import {
  GeoVistaProvider,
  useGeoVista,
} from './context/GeoVistaContext';

import { Navbar } from './components/Navbar';
import { PublicPortal } from './pages/PublicPortal';
import { OfficerPortal } from './pages/OfficerPortal';
import { ScenariosPage } from './pages/ScenariosPage';
import { LoginPage } from './pages/LoginPage';
import { OfficerLoginPage } from './pages/OfficerLoginPage';


const AppContent: React.FC = () => {
  const { currentTab, setCurrentTab } = useGeoVista();

  const [publicLoggedIn, setPublicLoggedIn] = React.useState(
    localStorage.getItem('geovista_public_logged_in') === 'true'
  );

  const [officerLoggedIn, setOfficerLoggedIn] = React.useState(
    localStorage.getItem('geovista_officer_logged_in') === 'true'
  );


  // Public Portal Login
  if (currentTab === 'public' && !publicLoggedIn) {
    return (
      <LoginPage
        onLogin={() => setPublicLoggedIn(true)}
        onOfficerLogin={() => setCurrentTab('officer')}
      />
    );
  }


  // Officer Portal Login
  if (currentTab === 'officer' && !officerLoggedIn) {
    return (
      <OfficerLoginPage
        onLogin={() => setOfficerLoggedIn(true)}
        onPublicLogin={() => setCurrentTab('public')}
      />
    );
  }


  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onPublicLogout={() => setPublicLoggedIn(false)}
        onOfficerLogout={() => setOfficerLoggedIn(false)}
      />

      <main className="flex-1 pb-12">
        {currentTab === 'public' && <PublicPortal />}

        {currentTab === 'officer' && <OfficerPortal />}

        {currentTab === 'scenarios' && <ScenariosPage />}
      </main>


      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <p className="text-xs text-slate-400">
            Smart India Hackathon 2026 • PS26011
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Ministry of Rural Development • Department of Land Resources
          </p>

        </div>
      </footer>

    </div>
  );
};


const App: React.FC = () => {
  return (
    <GeoVistaProvider>
      <AppContent />
    </GeoVistaProvider>
  );
};


export default App;