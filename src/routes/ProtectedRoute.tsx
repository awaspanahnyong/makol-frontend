import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { UserRole } from '@/types';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { user, isAuthenticated, isInitialized } = useAuthStore();
  const location = useLocation();

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8F5]">
        <LoadingSpinner size="lg" text="Memverifikasi sesi keanggotaan..." />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    // If user's role is not in allowedRoles, redirect appropriately
    if (!allowedRoles.includes(user.role)) {
      if (user.role === 'SUPERADMIN') {
        return <Navigate to="/admin" replace />;
      }
      if (user.role === 'SELLER') {
        return <Navigate to="/seller" replace />;
      }
      return <Navigate to="/" replace />; // BUYER goes to marketplace
    }
  }

  return <>{children}</>;
};
