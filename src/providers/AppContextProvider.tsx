import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ActiveHouseholdContext } from '@/types';

type AppContextValue = {
  activeHousehold: ActiveHouseholdContext | null;
  setActiveHousehold: (value: ActiveHouseholdContext | null) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [activeHousehold, setActiveHousehold] = useState<ActiveHouseholdContext | null>(null);

  const value = useMemo(() => ({ activeHousehold, setActiveHousehold }), [activeHousehold]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppContextProvider');
  return ctx;
}
