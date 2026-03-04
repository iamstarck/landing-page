import type { RoutesProps } from "@/App";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import DashboardSidebar from "@/shared/components/DashboardSidebar";
import { ADMIN_ROUTES } from "@/types/definitions";
import { Outlet, useLocation } from "react-router-dom";

const DashboardLayout = ({ setUser }: RoutesProps) => {
  const location = useLocation();

  const pathname = location.pathname.split("/")[2] ?? "";

  const routeMeta = Object.values(ADMIN_ROUTES).find(
    (r) => r.slug === pathname,
  );

  return (
    <SidebarProvider>
      <DashboardSidebar setUser={setUser} />
      <SidebarInset>
        <header className="flex my-4 shrink-0 items-center transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-3xl font-semibold">{routeMeta?.title}</h1>
            <span className="text-muted-foreground">{routeMeta?.subtitle}</span>
          </div>
        </header>

        <main className="mx-4 mb-4 space-y-4">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
