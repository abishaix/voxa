'use client';

import React, { createContext, useContext, useReducer } from 'react';
import { AppState, NavigationAction, navigationReducer } from './navigation';

interface NavigationContextType {
  state: AppState;
  navigate: (action: NavigationAction) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(navigationReducer, {
    screen: 'login',
    isLoggedIn: false,
  });

  const navigate = (action: NavigationAction) => {
    dispatch(action);
  };

  return (
    <NavigationContext.Provider value={{ state, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
}
