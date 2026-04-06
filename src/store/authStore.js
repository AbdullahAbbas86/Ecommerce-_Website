import { create } from 'zustand';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  role: null, // 'user', 'admin', 'vendor'
  token: null,
  vendorId: null, // Vendor ID for vendor users
  registeredUsers: [], // Track registered users
  
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user,
    token: user ? Math.random().toString(36).substr(2) : null
  }),
  
  setRole: (role) => set({ role }),
  
  logout: () => set({ 
    user: null, 
    isAuthenticated: false, 
    role: null, 
    token: null,
    vendorId: null
  }),
  
  // Check if user has permission
  hasPermission: (requiredRole) => {
    const state = get();
    if (!state.isAuthenticated) return false;
    
    const roleHierarchy = {
      'admin': 3,
      'vendor': 2,
      'user': 1
    };
    
    return (roleHierarchy[state.role] || 0) >= (roleHierarchy[requiredRole] || 0);
  },
  
  // Check if user is specific role
  isRole: (roleToCheck) => {
    return get().role === roleToCheck;
  },
  
  // Login with demo auth - must be registered first
  login: async (email, password, selectedRole = null) => {
    try {
      const registeredUsers = get().registeredUsers;
      
      // Check if user is registered
      const registeredUser = registeredUsers.find(u => u.email === email);
      if (!registeredUser) {
        return { success: false, error: 'Email not registered. Please sign up first.' };
      }

      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Use selected role if provided, otherwise use registered role
      const userRole = selectedRole || registeredUser.role;
      
      const user = {
        id: registeredUser.id,
        name: registeredUser.name,
        email: registeredUser.email,
        role: userRole,
        createdAt: registeredUser.createdAt
      };
      
      set({ 
        user, 
        isAuthenticated: true, 
        role: userRole,
        token: Math.random().toString(36).substr(2),
        vendorId: userRole === 'vendor' ? registeredUser.id : null
      });
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  
  // Register with role selection
  register: async (name, email, password, role = 'user') => {
    try {
      const registeredUsers = get().registeredUsers;
      
      // Check if email already registered
      if (registeredUsers.find(u => u.email === email)) {
        return { success: false, error: 'Email already registered. Please login.' };
      }

      await new Promise(resolve => setTimeout(resolve, 500));
      
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        role,
        createdAt: new Date().toISOString()
      };
      
      // Add to registered users list
      set({ 
        user, 
        isAuthenticated: true, 
        role,
        token: Math.random().toString(36).substr(2),
        vendorId: role === 'vendor' ? user.id : null,
        registeredUsers: [...registeredUsers, user]
      });
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}));