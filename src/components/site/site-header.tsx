import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet.tsx";
import { NAV_LINKS } from "@/lib/site.ts";
import { cn } from "@/lib/utils.ts";
import Logo from "./logo.tsx";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative cursor-pointer px-1 py-2 text-[13px] font-semibold tracking-wide transition-colors hover:text-primary",
    isActive ? "text-primary" : "text-foreground/80",
  );

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link to="/" className="shrink-0 cursor-pointer" aria-label="Togman Technologies home">
          <Logo className="h-9 lg:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/contact">Book a Discovery Call</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo className="h-8 self-start" />
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "cursor-pointer rounded-md px-3 py-3 font-semibold transition-colors hover:bg-accent",
                        isActive && "bg-accent text-accent-foreground",
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Button asChild className="mt-4">
                  <Link to="/contact" onClick={() => setOpen(false)}>
                    Book a Discovery Call
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
