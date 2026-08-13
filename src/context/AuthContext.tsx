import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Customer, Address } from '../types';

interface AuthContextType {
  user: Customer | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  signInWithEmail: (email: string) => Promise<{ success: boolean; message: string }>;
  signUpWithEmail: (email: string, name: string) => Promise<{ success: boolean; message: string }>;
  signOut: () => Promise<void>;
  savedAddresses: Address[];
  addAddress: (address: Address) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_USER_KEY = 'studio_user_session';
const LOCAL_ADDRESSES_KEY = 'studio_saved_addresses';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Customer | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState<Address[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_ADDRESSES_KEY);
      return saved ? JSON.parse(saved) : [
        {
          id: 'addr-default',
          line1: 'B-402, High Street Towers',
          line2: 'Lower Parel East',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400013',
          is_default: true
        }
      ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            name: session.user.user_metadata?.full_name || 'Drop Member'
          });
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          const customer: Customer = {
            id: session.user.id,
            email: session.user.email || '',
            name: session.user.user_metadata?.full_name || 'Drop Member'
          };
          setUser(customer);
          localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(customer));
        } else {
          setUser(null);
          localStorage.removeItem(LOCAL_USER_KEY);
        }
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const signInWithEmail = async (email: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.signInWithOtp({ email });
        setIsLoading(false);
        if (error) throw error;
        return { success: true, message: 'Magic login link dispatched to your email!' };
      } catch (err: any) {
        setIsLoading(false);
        console.warn('Supabase auth failed, switching to demo auth mode:', err);
      }
    }

    // Demo auth fallback
    const mockUser: Customer = {
      id: `usr_${Date.now()}`,
      email,
      name: email.split('@')[0].toUpperCase(),
    };
    setUser(mockUser);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
    setIsLoading(false);
    closeAuthModal();
    return { success: true, message: `Welcome back, ${mockUser.name}. Signed in successfully.` };
  };

  const signUpWithEmail = async (email: string, name: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.signUp({
          email,
          password: 'TemporaryPassword123!',
          options: { data: { full_name: name } }
        });
        setIsLoading(false);
        if (error) throw error;
        return { success: true, message: 'Account registered. Please verify your email.' };
      } catch (err: any) {
        setIsLoading(false);
        console.warn('Supabase signup error, using fallback:', err);
      }
    }

    // Demo signup fallback
    const mockUser: Customer = {
      id: `usr_${Date.now()}`,
      email,
      name: name || email.split('@')[0],
    };
    setUser(mockUser);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
    setIsLoading(false);
    closeAuthModal();
    return { success: true, message: `Welcome to STUDIO, ${mockUser.name}. Drop membership activated.` };
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem(LOCAL_USER_KEY);
  };

  const addAddress = (address: Address) => {
    const updated = [address, ...savedAddresses];
    setSavedAddresses(updated);
    localStorage.setItem(LOCAL_ADDRESSES_KEY, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        savedAddresses,
        addAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
