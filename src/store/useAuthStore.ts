import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types/User';


interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) => { 
        localStorage.setItem('mi_llave_secreta', token)
        set({
        user: user,
        token: token,
        isAuthenticated: true
      })
    },

      logout: () => {
        localStorage.removeItem('mi_llave_secreta'); 
        set({ user: null, token: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage', 
    }
  )
);

export default useAuthStore;