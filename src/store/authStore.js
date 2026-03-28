import { create } from 'zustand';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  role: null, // 'user', 'admin', 'vendor'
  token: null,
  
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
    token: null 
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
  
  // Login with demo auth
  login: async (email, password) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let userRole = 'user';
      if (email.includes('admin')) {
        userRole = 'admin';
      } else if (email.includes('vendor')) {
        userRole = 'vendor';
      }
      
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0],
        email: email,
        role: userRole,
        createdAt: new Date().toISOString()
      };
      
      set({ 
        user, 
        isAuthenticated: true, 
        role: userRole,
        token: Math.random().toString(36).substr(2)
      });
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  
  // Register with role selection
  register: async (name, email, password, role = 'user') => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        role,
        createdAt: new Date().toISOString()
      };
      
      set({ 
        user, 
        isAuthenticated: true, 
        role,
        token: Math.random().toString(36).substr(2)
      });
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}));