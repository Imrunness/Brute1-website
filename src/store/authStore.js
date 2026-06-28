import create from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  profileComplete: false,
  
  login: (email, password) => {
    if (email && password) {
      set({
        user: { email },
        isAuthenticated: true,
      });
      return true;
    }
    return false;
  },
  
  completeProfile: (name, username) => {
    set((state) => ({
      user: { ...state.user, name, username },
      profileComplete: true,
    }));
  },
  
  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      profileComplete: false,
    });
  },
}));
