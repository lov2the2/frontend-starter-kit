import type { NavLink } from "@/types";

export const SITE_CONFIG = {
    name: "Starter Kit",
    description:
        "A modern web starter kit built with Next.js, Tailwind CSS, and shadcn/ui. Start building beautiful, responsive web applications in minutes.",
    url: "https://starter-kit.example.com",
} as const;

export const NAV_LINKS: NavLink[] = [
    { label: "Features", href: "#features" },
    { label: "Docs", href: "#docs" },
    { label: "GitHub", href: "#github" },
];

export const FOOTER_CONFIG = {
    credit: "Built with Next.js, Tailwind CSS & shadcn/ui",
} as const;
