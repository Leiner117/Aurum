import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { RealtimeSyncProvider } from "@/components/layout/RealtimeSyncProvider";
import { FloatingMenu } from "@/components/layout/FloatingMenu";
import { PushNotificationsBridge } from "@/components/layout/PushNotificationsBridge";
import { BiometricLockScreen } from "@/components/layout/BiometricLockScreen";
import { RefreshIndicator } from "@/components/layout/RefreshIndicator";
import { SCROLL_ROOT_ID } from "@/constants/layout.constants";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RealtimeSyncProvider>
      <div className="flex h-dvh overflow-hidden">
        <Sidebar />
        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header />
          <RefreshIndicator />
          <main
            id={SCROLL_ROOT_ID}
            className="scroll-area flex-1 overflow-y-auto px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:px-6 lg:pb-[calc(2rem+env(safe-area-inset-bottom))]"
          >
            {children}
          </main>
        </div>
      </div>
      <FloatingMenu />
      <PushNotificationsBridge />
      <BiometricLockScreen />
    </RealtimeSyncProvider>
  );
}
