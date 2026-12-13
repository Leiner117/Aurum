"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store/store";

interface ReduxProviderProps {
  children: React.ReactNode;
  /** Shown while the persisted store rehydrates — passed in so providers stay free of UI imports */
  loading: React.ReactNode;
}

export const ReduxProvider = ({ children, loading }: ReduxProviderProps) => (
  <Provider store={store}>
    <PersistGate
      loading={loading}
      persistor={persistor}
    >
      {children}
    </PersistGate>
  </Provider>
);
