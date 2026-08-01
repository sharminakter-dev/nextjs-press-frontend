"use client"

import Link from "next/link"
import {
  User,
  Settings,
  LifeBuoy,
  LogOut,
  Menu,
  Home,
  Briefcase,
  Phone,
  Newspaper,
  Crown,
  LayoutDashboard,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { logout } from "@/service/logOut"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { NavbarProps } from "@/lib/types"

// Navigation items configuration
const navLinks = [
  { title: "Home", href: "/", icon: Home },
  { title: "About", href: "/about", icon: User },
  { title: "Services", href: "/services" , icon: Briefcase},
  { title: "Contact", href: "/contact", icon: Phone },
  { title: "News", href: "/news", icon: Newspaper },
  { title: "Premium", href: "/premium", icon: Crown },
];

// User dropdown options, split into groups.
const userMenuGroups = [
  [
    { title: "Dashboard", action: "dashboard", icon: LayoutDashboard },
    { title: "Profile",  action: "profile", icon: User },
    { title: "Settings",  action: "settings", icon: Settings },
  ],
  [{ title: "Support", action: "support", icon: LifeBuoy }],
]

export function Navbar({user} : NavbarProps) {

  // console.log(user.success, "success");
  const router = useRouter();

  const handleUserMenuAction = async(action: string) =>{

    if(action === "dashboard"){

      if(user.data.profile.role === "USER"){
        router.push("/dashboard");
      }else if(user.data.profile.role === "AUTHOR"){
        router.push("/author-dashboard");
      }else if(user.data.profile.role === "ADMIN"){
        router.push("/admin-dashboard");
      }

      return;

    }

    if(action === "logout"){
      await logout();
      toast.success("User Logged Out Successfully");
      router.push("/login");
    }
  }


  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold tracking-tight text-primary">NextJS Press</span>
        </Link>

        {/* Desktop nav links */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <Link href={link.href} 
                  className="text-sm font-medium">
                    <span>{link.title}</span>
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right side: mobile menu + user dropdown */}
        <div className="flex items-center gap-2">
          {/* Mobile nav dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div className="md:hidden cursor-pointer">
                  <Menu />
                  <span className="sr-only">Toggle navigation menu</span>
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuGroup>
                {navLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <DropdownMenuItem key={link.href} asChild>
                        <Link href={link.href}>
                            <Icon  className="mr-2 h-4 w-4" />
                            <span>{link.title}</span>
                        </Link>
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User dropdown */}
          {
            user.success? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  
                    <div className="cursor-pointer">
                      <Avatar className="size-9">
                        <AvatarImage src="/user-avatar.png" alt="Jane Doe" />
                        <AvatarFallback> {user.data?.profile.name } </AvatarFallback>
                      </Avatar>
                    </div>
                  
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium"> {user.data?.profile.name} </span>
                        <span className="text-xs font-normal text-muted-foreground">
                          {user.data?.profile.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  {userMenuGroups.map((group, i) => (
                    <DropdownMenuGroup key={i}>
                      {group.map((item) => {
                        const Icon = item.icon
                        return (
                          <DropdownMenuItem 
                          key={item.title} 
                          onClick={() => handleUserMenuAction(item.action)}
                          >
                            <Icon />
                            {item.title}
                          </DropdownMenuItem>
                        )
                      })}
                      <DropdownMenuSeparator />
                    </DropdownMenuGroup>
                  ))}
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={ async() => {
                      await handleUserMenuAction("logout");
                    }}
                  >
                    <LogOut />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : <Link href={"/login"}>
                  <Button className="cursor-pointer">
                    Login
                  </Button>
            </Link>


          }

        </div>
      </div>
    </header>
  )
}
