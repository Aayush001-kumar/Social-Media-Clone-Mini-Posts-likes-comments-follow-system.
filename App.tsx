import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './services/store';
import { AppView } from './types';
import { Background } from './components/Background';
import { Navbar, Header } from './components/Navbar';
import { CreatePostModal } from './components/CreatePostModal';
import { PermissionModal } from './components/PermissionModal';

// Pages
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Notifications } from './pages/Notifications';
import { Profile } from './pages/Profile';
import { Auth } from './pages/Auth';

const AppContent: React.FC = () => {
  const { view, user } = useApp();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenCreate = () => setIsCreateModalOpen(true);
    window.addEventListener('open-create-post', handleOpenCreate);
    return () => window.removeEventListener('open-create-post', handleOpenCreate);
  }, []);

  // Trigger permission modal if logged in and not previously asked
  useEffect(() => {
    const showChrome = view !== AppView.ONBOARDING && view !== AppView.AUTH;
    const hasAskedPermissions = localStorage.getItem('campusphere_permissions_asked');

    if (showChrome && !hasAskedPermissions) {
        // Small delay to allow transition animations to finish before popping up
        const timer = setTimeout(() => {
            setIsPermissionModalOpen(true);
        }, 2000);
        return () => clearTimeout(timer);
    }
  }, [view]);

  const renderView = () => {
    switch (view) {
      case AppView.AUTH: return <Auth />;
      case AppView.ONBOARDING: return <Onboarding />;
      case AppView.HOME: return <Home />;
      case AppView.EXPLORE: return <Explore />;
      case AppView.NOTIFICATIONS: return <Notifications />;
      case AppView.PROFILE: return <Profile />;
      default: return <Home />;
    }
  };

  // Views that show the main app chrome (Header/Nav)
  const showChrome = view !== AppView.ONBOARDING && view !== AppView.AUTH;

  return (
    <div className="text-white min-h-screen font-sans selection:bg-secondary selection:text-black">
      <Background />
      
      {showChrome && <Header />}
      
      <main className="transition-opacity duration-300">
        {renderView()}
      </main>

      {showChrome && <Navbar />}
      
      <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
      <PermissionModal isOpen={isPermissionModalOpen} onClose={() => setIsPermissionModalOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;