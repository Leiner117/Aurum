"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store/store";
import { AppSplash } from "@/components/layout/AppSplash";

interface ReduxProviderProps {
  children: React.ReactNode;
}

export const ReduxProvider = ({ children }: ReduxProviderProps) => (
  <Provider store={store}>
    <PersistGate
      loading={<AppSplash />}
      persistor={persistor}
    >
      {children}
    </PersistGate>
  </Provider>
);
