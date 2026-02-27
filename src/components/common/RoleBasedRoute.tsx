import React, { lazy, Suspense } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Layout } from '@/components/layouts/Layout';

const Dashboard = lazy(() => import('@/pages/Dashboard'));
const DoctorDashboard = lazy(() => import('@/pages/DoctorDashboard'));
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'));

export const RoleBasedRoute: React.FC = () => {
  const { user } = useAuth();

  const getDashboard = () => {
    switch (user?.role) {
      case 'doctor':
        return <DoctorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'patient':
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
        {getDashboard()}
      </Suspense>
    </Layout>
  );
};
