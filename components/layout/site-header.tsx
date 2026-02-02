import Link from "next/link";

import { NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <Link href="/" className="mr-6 font-bold">
                    {SITE_CONFIG.name}
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="ml-auto flex items-center">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
