import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { user, isAuthenticated, role, logout, login, register, hasPermission, isRole } = useAuthStore();

  const isAdmin = () => isRole('admin');
  const isVendor = () => isRole('vendor');
  const isUser = () => isRole('user');
  const isSuperAdmin = () => isRole('superadmin');

  const canViewDashboard = () => isAuthenticated && (isAdmin() || isUser());
  const canManageProducts = () => isAdmin() || isVendor();
  const canManageOrders = () => isAdmin() || isVendor();
  const canViewAnalytics = () => isAdmin();

  return {
    user,
    isAuthenticated,
    role,
    logout,
    login,
    register,
    hasPermission,
    isRole,
    isAdmin,
    isVendor,
    isUser,
    isSuperAdmin,
    canViewDashboard,
    canManageProducts,
    canManageOrders,
    canViewAnalytics
  };
};

export default useAuth;
