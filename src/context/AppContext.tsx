import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, Apartment } from '../types';

interface VisitorProfile {
  phone: string;
  countryCode: string;
}

interface AppContextType {
  user: User | null;
  isDeviceSecure: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  goBack: () => void;
  selectedApartment: Apartment | null;
  setSelectedApartment: (apartment: Apartment | null) => void;
  visitorProfile: VisitorProfile | null;
  setVisitorProfile: (profile: VisitorProfile | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isDeviceSecure] = useState(true); // Mock: set to false to test blocked device screen
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [navigationHistory, setNavigationHistory] = useState<string[]>(['splash']);
  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const [visitorProfile, setVisitorProfile] = useState<VisitorProfile | null>(null);

  const logout = () => {
    setUser(null);
    setVisitorProfile(null);
    setCurrentScreen('auth-v2-welcome');
    setNavigationHistory(['auth-v2-welcome']);
  };

  const handleSetCurrentScreen = (screen: string) => {
    setCurrentScreen(screen);
    setNavigationHistory(prev => [...prev, screen]);
  };

  const goBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop(); // Remove current screen
      const previousScreen = newHistory[newHistory.length - 1] || 'visitor-home';
      setNavigationHistory(newHistory);
      setCurrentScreen(previousScreen);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isDeviceSecure,
        setUser,
        logout,
        currentScreen,
        setCurrentScreen: handleSetCurrentScreen,
        goBack,
        selectedApartment,
        setSelectedApartment,
        visitorProfile,
        setVisitorProfile
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}