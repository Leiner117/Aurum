"use client";

import { AccountCard } from "./AccountCard";
import { Landmark } from "lucide-react";
import type { Account } from "@/types/account.types";
import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";

interface AccountListProps {
  accounts: Account[];
  onEdit: (account: Account) => void;
  onDelete: (id: string) => void;
  isSelected: (id: string) => boolean;
  onToggleSelect: (id: string) => void;
}

export const AccountList = ({
  accounts,
  onEdit,
  onDelete,
  isSelected,
  onToggleSelect,
}: AccountListProps) => {
  if (!accounts.length) {
    return (
      <div className="flex animate-rise-in flex-col items-center justify-center py-16 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)]">
          <Landmark className="h-6 w-6 text-[var(--color-primary-text)]" />
        </div>
        <p className="text-sm font-medium text-[var(--color-foreground)]">No accounts yet</p>
        <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
          Add your bank accounts and wallets to track balances
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-[var(--color-border)]">
      {accounts.map((account, index) => (
        <div
          key={account.id}
          className="animate-rise-in"
          style={{ animationDelay: `${Math.min(index, STAGGER_MAX_ITEMS) * STAGGER_STEP_MS}ms` }}
        >
        <AccountCard
          account={account}
          onEdit={onEdit}
          onDelete={onDelete}
          isSelected={isSelected(account.id)}
          onToggleSelect={onToggleSelect}
        />
        </div>
      ))}
    </div>
  );
};
