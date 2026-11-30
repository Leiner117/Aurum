import {
  LayoutDashboard,
  Receipt,
  Tag,
  Target,
  BarChart3,
  RefreshCw,
  Settings,
  Landmark,
  PiggyBank,
  ArrowLeftRight,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "./routes.constants";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

// Single source for the sidebar and the mobile drawer
export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "Accounts", href: ROUTES.ACCOUNTS, icon: Landmark },
  { label: "Transactions", href: ROUTES.EXPENSES, icon: Receipt },
  { label: "Categories", href: ROUTES.CATEGORIES, icon: Tag },
  { label: "Budgets", href: ROUTES.BUDGETS, icon: Target },
  { label: "Reports", href: ROUTES.REPORTS, icon: BarChart3 },
  { label: "Recurring", href: ROUTES.RECURRING, icon: RefreshCw },
  { label: "Goals", href: ROUTES.GOALS, icon: PiggyBank },
  { label: "Transfers", href: ROUTES.TRANSFERS, icon: ArrowLeftRight },
  { label: "Settings", href: ROUTES.SETTINGS, icon: Settings },
];

// Quick-access shortcuts in the floating action menu
export const FLOATING_MENU_ITEMS: NavItem[] = [
  { label: "Transactions", href: ROUTES.EXPENSES, icon: Receipt },
  { label: "Accounts", href: ROUTES.ACCOUNTS, icon: Landmark },
  { label: "Budgets", href: ROUTES.BUDGETS, icon: Target },
  { label: "Transfers", href: ROUTES.TRANSFERS, icon: ArrowLeftRight },
];

export const isNavItemActive = (pathname: string, href: string): boolean =>
  href === ROUTES.DASHBOARD ? pathname === href : pathname.startsWith(href);

// Each nav row is h-9 (2.25rem) + 0.25rem gap — the active pill slides by this step
export const NAV_ITEM_STEP_REM = 2.5;
