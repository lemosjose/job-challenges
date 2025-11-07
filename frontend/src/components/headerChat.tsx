import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Menu } from 'lucide-react';
import { headerLinks } from '@/variables/headerbar';

//exact same code from headerBar, but created separately so i don't need to change a component that is imported into other files
const HeaderChat = () => { 
    const navigate = useNavigate();
    const handleLogout = (): void => {
        localStorage.removeItem("authToken"); 
        navigate("/login");
    };

    return (
    <div>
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
    );
};

export default HeaderChat