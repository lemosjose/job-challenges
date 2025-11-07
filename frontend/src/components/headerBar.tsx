import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet';
import { headerLinks } from '@/variables/headerbar';
import { useNavigate } from 'react-router-dom';

export const HeaderBar = () => {
    const navigate = useNavigate();
    const handleLogout = (): void => {
        localStorage.removeItem("authToken"); 
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-end px-4 md:px-6">
                <nav className="hidden md:flex md:items-center md:gap-4">
                    <NavigationMenu>
                        <NavigationMenuList>

                            {headerLinks.map((item) => (
                                <NavigationMenuItem key={`${item.href}-${item.name}`}>
                                    <NavigationMenuLink asChild>
                                        <Link to={item.href} className={navigationMenuTriggerStyle()}>
                                            {item.name}
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                    
                    <Button onClick={handleLogout} variant="outline">
                        Log-out
                    </Button>
                </nav>

                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Open menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <nav className="flex flex-col gap-4 py-4">
                                {headerLinks.map((item) => (
                                    <SheetClose asChild key={`${item.href}-${item.name}-mobile`}>
                                        <Link
                                            to={item.href}
                                            className="text-lg font-medium text-muted-foreground hover:text-foreground"
                                        >
                                            {item.name}
                                        </Link>
                                    </SheetClose>
                                ))}
                                <Button onClick={handleLogout} variant="outline" className="mt-4">
                                    Log-out
                                </Button>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>

            </div>
        </header>
    );
}

export default HeaderBar;