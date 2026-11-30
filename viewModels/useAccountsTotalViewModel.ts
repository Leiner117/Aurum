"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ACCOUNTS_TOTAL_CURRENCY_STORAGE_KEY } from "@/constants/accounts.constants";
import { SUPPORTED_CURRENCIES } from "@/constants/currency.constants";
import { useCurrencyViewModel } from "@/viewModels/useCurrencyViewModel";
import type { Account } from "@/types/account.types";

export interface AccountsTotalViewModelReturn {
  total: number;
  currency: string;
  currencyOptions: string[];
  isLoadingRates: boolean;
  setCurrency: (currency: string) => void;
}

const readStoredCurrency = (): string | null => {
  try {
    return localStorage.getItem(ACCOUNTS_TOTAL_CURRENCY_STORAGE_KEY);
  } catch {
    return null;
  }
};

const writeStoredCurrency = (currency: string) => {
  try {
    localStorage.setItem(ACCOUNTS_TOTAL_CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Storage unavailable — choice just won't persist
  }
};

export const useAccountsTotalViewModel = (
  selectedAccounts: Account[]
): AccountsTotalViewModelReturn => {
  const { convert, defaultCurrency, isLoadingRates, rates } = useCurrencyViewModel();
  const [storedCurrency, setStoredCurrency] = useState<string | null>(null);

  useEffect(() => {
    setStoredCurrency(readStoredCurrency());
  }, []);

  // Only currencies we have a rate for can be converted to.
  const currencyOptions = useMemo(
    () =>
      SUPPORTED_CURRENCIES.map((c) => c.code as string).filter(
        (code) => code === defaultCurrency || code in rates
      ),
    [defaultCurrency, rates]
  );

  const currency =
    storedCurrency && currencyOptions.includes(storedCurrency) ? storedCurrency : defaultCurrency;

  const setCurrency = useCallback((next: string) => {
    setStoredCurrency(next);
    writeStoredCurrency(next);
  }, []);

  const total = selectedAccounts.reduce(
    (sum, a) => sum + convert(a.balance, a.currency, currency),
    0
  );

  return {
    total,
    currency,
    currencyOptions,
    isLoadingRates: isLoadingRates || !Object.keys(rates).length,
    setCurrency,
  };
};
