import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { MoonStarIcon } from "lucide-react";
import type { ComponentProps } from "react";
import SidebarNav from "./SidebarNav";
import type { RoutesProps } from "@/App";
import { Link } from "react-router-dom";

interface DashboardSidebarProps extends ComponentProps<typeof Sidebar> {
  setUser: RoutesProps["setUser"];
}

const DashboardSidebar = ({ setUser, ...props }: DashboardSidebarProps) => {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              asChild
            >
              <Link to={"/admin/dashboard"}>
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <MoonStarIcon className="size-4" />
                </div>
                <span className="font-bold text-lg">App Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarNav setUser={setUser} />
      </SidebarContent>
    </Sidebar>
  );
};

export default DashboardSidebar;
