
"use client";

import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { BarChart2, LogOut, Shield, Trophy, Server } from "lucide-react";
import { cn } from "@/lib/utils";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname();

  if (pathname === '/admin/login') {
     return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-muted/50 p-4">
        {children}
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4">
                    <Link href="/admin/dashboard" className="flex items-center gap-2" aria-label="SpotIn Admin Home">
                        <Trophy className="h-7 w-7 text-primary" />
                        <span className="font-headline text-xl font-semibold text-primary">SpotIn</span>
                    </Link>
                    <nav className="hidden sm:flex items-center gap-2">
                        <Link href="/admin/dashboard" className={cn("text-sm font-medium", pathname.startsWith('/admin/dashboard') ? "text-primary" : "text-muted-foreground hover:text-primary")}>Dashboard</Link>
                        <Link href="/admin/analytics" className={cn("text-sm font-medium", pathname.startsWith('/admin/analytics') ? "text-primary" : "text-muted-foreground hover:text-primary")}>Analytics</Link>
                        <Link href="/admin/security" className={cn("text-sm font-medium", pathname.startsWith('/admin/security') ? "text-primary" : "text-muted-foreground hover:text-primary")}>Security</Link>
                        <Link href="/admin/monitoring" className={cn("text-sm font-medium", pathname.startsWith('/admin/monitoring') ? "text-primary" : "text-muted-foreground hover:text-primary")}>Monitoring</Link>
                    </nav>
                </div>
                 <div className="flex items-center gap-2">
                    <Button asChild variant="outline">
                        <Link href="/"><LogOut className="mr-2 h-4 w-4" />Exit Admin View</Link>
                    </Button>
                </div>
            </div>
        </header>
        <main className="container mx-auto p-4 sm:p-6 lg:p-8">
             <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
                <Shield className="w-10 h-10 mr-3" />
                Admin Panel
            </h1>
            <p className="text-muted-foreground mb-6">Welcome, Admin. Manage users, content, and system settings.</p>
            {children}
        </main>
    </div>
  )
}
