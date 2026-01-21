

import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header.tsx';
import HomePage from './components/HomePage.tsx';
import LocationsPage from './components/LocationsPage.tsx';
import ListingsPage from './components/ListingsPage.tsx';
import ListPropertyPage from './components/ListPropertyPage.tsx';
import AboutPage from './components/AboutPage.tsx';
import ContactPage from './components/ContactPage.tsx';
import ContactCTA from './components/ContactCTA.tsx';
import SiteFooter from './components/SiteFooter.tsx';
import AiAssistant from './components/AiAssistant.tsx';
import ListingDetailsPage from './components/ListingDetailsPage.tsx';
import AgentWelcomeGate from './components/AgentWelcomeGate.tsx';

// Contexts
import { AuthProvider, useAuth } from './contexts/AuthContext.tsx';
import { DataProvider } from './contexts/DataContext.tsx';
import { TrackingProvider } from './contexts/TrackingContext.tsx';
import { ToastProvider } from './contexts/ToastContext.tsx';

// Admin Components
import LoginPage from './components/admin/LoginPage.tsx';
import AdminLayout from './components/admin/AdminLayout.tsx';
import Dashboard from './components/admin/Dashboard.tsx';
import ListingsManager from './components/admin/ListingsManager.tsx';
import AgentsManager from './components/admin/AgentsManager.tsx';
import LocationsManager from './components/admin/LocationsManager.tsx';
import TeamManager from './components/admin/TeamManager.tsx';
import PageEditor from './components/admin/PageEditor.tsx';
import LeadsManager from './components/admin/LeadsManager.tsx';
import { DevicePreviewWrapper } from './components/dev/DevicePreviewWrapper.tsx';

const PublicLayout: React.FC = () => {
  const location = useLocation();
  const showContactCTA = !['/sell', '/contact'].includes(location.pathname);

  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-gold-400 selection:text-white">
      {/* The Gate sits on top of the layout */}
      <AgentWelcomeGate />

      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listings/:id" element={<ListingDetailsPage />} />
          <Route path="/sell" element={<ListPropertyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      {showContactCTA && <ContactCTA />}
      <SiteFooter />
      <AiAssistant />
    </div>
  );
}

// Protected Route Component
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout>{children}</AdminLayout>;
};

const App: React.FC = () => {
  return (
    <DevicePreviewWrapper>
      <AuthProvider>
        <DataProvider>
          <ToastProvider>
            <HashRouter>
              {/* Tracking Provider must be inside HashRouter to use useSearchParams */}
              <TrackingProvider>
                <Routes>
                  {/* Admin Routes */}
                  <Route path="/admin/login" element={<LoginPage />} />
                  <Route path="/admin/*" element={
                    <RequireAuth>
                      <Routes>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="leads" element={<LeadsManager />} />
                        <Route path="listings" element={<ListingsManager />} />
                        <Route path="agents" element={<AgentsManager />} />
                        <Route path="locations" element={<LocationsManager />} />
                        <Route path="team" element={<TeamManager />} />
                        <Route path="pages" element={<PageEditor />} />
                        <Route path="*" element={<Navigate to="dashboard" />} />
                      </Routes>
                    </RequireAuth>
                  } />

                  {/* Public Routes */}
                  <Route path="/*" element={<PublicLayout />} />
                </Routes>
              </TrackingProvider>
            </HashRouter>
          </ToastProvider>
        </DataProvider>
      </AuthProvider>
    </DevicePreviewWrapper>
  );
};

export default App;
