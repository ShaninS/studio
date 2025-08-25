import type { ReactNode } from 'react';
import { SidebarProvider, Sidebar, SidebarInset, SidebarRail } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/sidebar';
import { AppHeader } from '@/components/header';
import { AdBanner } from '@/components/dashboard/ad-banner';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen">
        <AppSidebar />
        <SidebarRail />
        <SidebarInset className="flex-1">
            <AppHeader />
            <main className="p-4 sm:p-6">
              {children}
            </main>
            <AdBanner />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
