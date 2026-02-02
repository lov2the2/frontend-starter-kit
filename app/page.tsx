import { Code, Layers, Moon, Zap } from "lucide-react";

import { SITE_CONFIG } from "@/config/site";
import type { Feature } from "@/types";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const FEATURES: Feature[] = [
    {
        title: "Dark Mode",
        description:
            "Seamless light and dark theme switching with system preference detection.",
        icon: "moon",
    },
    {
        title: "Type Safe",
        description:
            "Built with TypeScript for robust type checking and better developer experience.",
        icon: "code",
    },
    {
        title: "Component Library",
        description:
            "Pre-configured shadcn/ui components that are accessible and customizable.",
        icon: "layers",
    },
    {
        title: "Fast & Modern",
        description:
            "Powered by Next.js App Router with server components and optimized performance.",
        icon: "zap",
    },
];

const ICON_MAP = {
    moon: Moon,
    code: Code,
    layers: Layers,
    zap: Zap,
} as const;

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="container flex flex-col items-center gap-6 py-24 text-center md:py-32">
                <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                    Build Beautiful Web Apps{" "}
                    <span className="text-muted-foreground">in Minutes</span>
                </h1>
                <p className="max-w-[42rem] text-lg text-muted-foreground sm:text-xl">
                    {SITE_CONFIG.description}
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Button size="lg">Get Started</Button>
                    <Button variant="outline" size="lg">
                        View on GitHub
                    </Button>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="container py-16 md:py-24">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Everything You Need
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        A carefully curated set of tools and patterns to
                        kickstart your next project.
                    </p>
                </div>
                <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
                    {FEATURES.map((feature) => {
                        const Icon = ICON_MAP[feature.icon as keyof typeof ICON_MAP];
                        return (
                            <Card key={feature.title}>
                                <CardHeader>
                                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <CardTitle>{feature.title}</CardTitle>
                                    <CardDescription>
                                        {feature.description}
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        );
                    })}
                </div>
            </section>
        </>
    );
}
