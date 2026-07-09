import { Link } from "react-router-dom"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Home } from "lucide-react"
import { IconBook } from "@tabler/icons-react"
import { SocialMenu } from "@/components/SocialMenu"

export function Navbar() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink>
            <Link to="/">
              <Home />
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem></NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            <IconBook />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink>
              <Link to="/about">Sobre</Link>
            </NavigationMenuLink>
            <SocialMenu title="Contatos" variant="link" />
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>

    //   <ul>
    //     <Link to="/">Home</Link>
    //   </ul>
    //   <ul>
    //     <Link to="/about">Sobre</Link>
    //   </ul>
    // </nav>
  )
}
