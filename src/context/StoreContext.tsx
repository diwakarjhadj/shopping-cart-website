import React, { createContext, useContext, ReactNode } from 'react';
import { rootStore, RootStore } from '../stores/RootStore';

const StoreContext = createContext<RootStore>(rootStore);

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps): JSX.Element {
  return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
}

export function useStore(): RootStore {
  return useContext(StoreContext);
}

export default StoreContext;
