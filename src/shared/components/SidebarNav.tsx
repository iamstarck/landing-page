import type { RoutesProps } from "@/App";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ADMIN_ROUTES } from "@/types/definitions";
import {
  FileTextIcon,
  ImageIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  SettingsIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

interface SidebarNavProps {
  setUser: RoutesProps["setUser"];
}

const ICON_MAP: Record<string, LucideIcon> = {
  dashboard: LayoutDashboardIcon,
  posts: FileTextIcon,
  media: ImageIcon,
  users: UsersIcon,
  settings: SettingsIcon,
};

const SidebarNav = ({ setUser }: SidebarNavProps) => {
  const navigate = useNavigate();

  function logOut() {
    setUser(null);
    navigate("/");
  }

  return (
    <SidebarGroup className="h-full">
      <SidebarMenu className="h-full">
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col gap-2">
            {Object.values(ADMIN_ROUTES).map((route) => {
              const Icon = ICON_MAP[route.slug];

              return (
                <SidebarMenuItem key={route.slug}>
                  <NavLink
                    to={`/admin/${route.slug}`}
                    className={({ isActive }) =>
                      isActive ? "font-semibold" : "hover:font-semibold"
                    }
                  >
                    <SidebarMenuButton className="hover:cursor-pointer">
                      {Icon && <Icon size={20} />}
                      <span className="text-base">{route.title}</span>
                    </SidebarMenuButton>
                  </NavLink>
                </SidebarMenuItem>
              );
            })}
          </div>

          <SidebarMenuItem>
            <SidebarMenuButton
              className="hover:cursor-pointer hover:font-semibold"
              onClick={logOut}
            >
              <LogOutIcon size={20} />
              <span className="text-base">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </div>
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default SidebarNav;
