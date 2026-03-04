import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";

const CustomNavbar = () => {
  return (
    <header className="flex items-center justify-between py-5 px-16 gap-2">
      <Link to={"/"}>
        <p className="text-2xl font-semibold text-primary leading-5">
          App Logo
        </p>
      </Link>

      <NavigationMenu>
        <NavigationMenuList className="gap-10">
          <NavigationMenuItem>
            <Link to={"/"} className="font-medium">
              Features
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link to={"/"} className="font-medium">
              About
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link to={"/"} className="font-medium">
              Pricing
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link to={"/"} className="font-medium">
              Contacts
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Button size={"lg"} className="p-4" asChild>
              <Link to={"/login"}>Login</Link>
            </Button>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
};

export default CustomNavbar;
