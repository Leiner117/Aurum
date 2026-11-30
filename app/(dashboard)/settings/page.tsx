"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { SegmentedControl, type SegmentedOption } from "@/components/ui/SegmentedControl";
import { MonthlyIncomeModal } from "@/components/budgets/MonthlyIncomeModal";
import { useCurrencyViewModel } from "@/viewModels/useCurrencyViewModel";
import { useTheme } from "@/providers/ThemeProvider";
import { useAuthViewModel } from "@/viewModels/useAuthViewModel";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMonthlyIncomeThunk, updateMonthlyIncomeThunk } from "@/store/slices/budgetsSlice";
import { useToast } from "@/providers/ToastProvider";
import { SUPPORTED_CURRENCIES } from "@/constants/currency.constants";
import { formatCurrency } from "@/lib/currency/format";
import { Sun, Moon, Monitor, LogOut, Pencil } from "lucide-react";
import type { MonthlyIncomeInput } from "@/lib/validators";
import { ApiTokenSection } from "@/components/settings/ApiTokenSection";
import { NotificationSettingsSection } from "@/components/settings/NotificationSettingsSection";
import { SecuritySettingsSection } from "@/components/settings/SecuritySettingsSection";

type ThemeChoice = "light" | "dark" | "system";

const THEME_OPTIONS: SegmentedOption<ThemeChoice>[] = [
  { label: "Light", value: "light", icon: <Sun className="h-4 w-4" /> },
  { label: "Dark", value: "dark", icon: <Moon className="h-4 w-4" /> },
  { label: "System", value: "system", icon: <Monitor className="h-4 w-4" /> },
];

const currencyOptions = SUPPORTED_CURRENCIES.map((c) => ({
  label: `${c.code} — ${c.name} (${c.symbol})`,
  value: c.code,
}));

const SettingsPage = () => {
  const [isIncomeOpen, setIsIncomeOpen] = useState(false);
  const { defaultCurrency, setDefaultCurrency } = useCurrencyViewModel();
  const { theme, setTheme } = useTheme();
  const { logout, isLoading } = useAuthViewModel();
  const { showToast } = useToast();
  const dispatch = useAppDispatch();
  const monthlyIncome = useAppSelector((s) => s.budgets.monthlyIncome);
  const monthlyIncomeCurrency = useAppSelector((s) => s.budgets.monthlyIncomeCurrency);
  const isIncomeLoading = useAppSelector((s) => s.budgets.isIncomeLoading);

  useEffect(() => {
    dispatch(fetchMonthlyIncomeThunk());
  }, [dispatch]);

  const handleCurrencyChange = async (cur: string) => {
    const ok = await setDefaultCurrency(cur);
    if (ok) showToast(`Default currency set to ${cur}`, "success");
    else showToast("Failed to update currency", "error");
  };

  const handleSetIncome = async (data: MonthlyIncomeInput) => {
    const result = await dispatch(updateMonthlyIncomeThunk({ amount: data.monthly_income, currency: data.currency }));
    const ok = !result.type.endsWith("/rejected");
    if (ok) {
      setIsIncomeOpen(false);
      showToast("Monthly income updated", "success");
    } else {
      showToast("Failed to update income", "error");
    }
  };

  return (
    <div className="max-w-lg space-y-6 [&>*]:animate-rise-in [&>*:nth-child(2)]:[animation-delay:40ms] [&>*:nth-child(3)]:[animation-delay:80ms] [&>*:nth-child(4)]:[animation-delay:120ms] [&>*:nth-child(n+5)]:[animation-delay:160ms]">
      <PageHeader title="Settings" description="Manage your preferences." />

      {/* Monthly income */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-[var(--color-foreground)]">
            Monthly Income
          </h2>
        </CardHeader>
        <CardBody>
          <div className="flex items-center justify-between gap-3">
            <p className="num text-sm text-[var(--color-muted-foreground)]">
              {monthlyIncome !== null && monthlyIncome !== undefined
                ? formatCurrency(monthlyIncome, monthlyIncomeCurrency)
                : "Not set — used to calculate savings and budget compliance."}
            </p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setIsIncomeOpen(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
              {monthlyIncome != null ? "Edit" : "Set"}
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Currency */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-[var(--color-foreground)]">
            Default Currency
          </h2>
        </CardHeader>
        <CardBody>
          <Select
            label="Currency used for budgets and reports"
            options={currencyOptions}
            value={defaultCurrency}
            onChange={(e) => handleCurrencyChange(e.target.value)}
          />
        </CardBody>
      </Card>

      {/* Theme */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-[var(--color-foreground)]">
            Appearance
          </h2>
        </CardHeader>
        <CardBody>
          <SegmentedControl
            options={THEME_OPTIONS}
            value={theme}
            onChange={setTheme}
            ariaLabel="Theme"
            className="w-full [&_button]:py-2"
          />
        </CardBody>
      </Card>

      <NotificationSettingsSection />

      <SecuritySettingsSection />

      {/* Gmail Add-on */}
      <ApiTokenSection />

      {/* Danger zone */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-[var(--color-danger)]">
            Account
          </h2>
        </CardHeader>
        <CardBody>
          <Button
            variant="danger"
            size="sm"
            onClick={logout}
            isLoading={isLoading}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </CardBody>
      </Card>

      <MonthlyIncomeModal
        isOpen={isIncomeOpen}
        currentIncome={monthlyIncome ?? null}
        currentCurrency={monthlyIncomeCurrency}
        isLoading={isIncomeLoading}
        onSubmit={handleSetIncome}
        onClose={() => setIsIncomeOpen(false)}
      />
    </div>
  );
};

export default SettingsPage;
