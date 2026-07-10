import { Link } from "react-router-dom"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Menu } from "lucide-react"
import { IconBook } from "@tabler/icons-react"
import { SocialMenu } from "@/components/SocialMenu"

export function Navbar() {
  return (
    <div className="px-4 py-0.5">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <Menu />
              Menu
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink>Opções</NavigationMenuLink>
              <SocialMenu title="Contatos" variant="default" />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <IconBook />
              Pages
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink>
                <Link to="/">Inicio</Link>
              </NavigationMenuLink>
              <NavigationMenuLink>
                <Link to="/about">Sobre</Link>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
