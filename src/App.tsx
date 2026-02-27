import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { BandwidthProvider } from '@/contexts/BandwidthContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { routes } from './routes';
import '@/lib/i18n';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BandwidthProvider>
        <Router>
          <Suspense fallback={<div className="flex items-center justify-center h-screen bg-background">Loading...</div>}>
            <Routes>
              {routes.map((route, index) => (
                <Route
                  key={index}
                  path={route.path}
                  element={route.element}
                />
              ))}
            </Routes>
          </Suspense>
          <Toaster />
        </Router>
      </BandwidthProvider>
    </AuthProvider>
  );
};

export default App;
