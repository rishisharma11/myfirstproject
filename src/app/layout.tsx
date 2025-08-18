
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/constants/nav-links";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserNav } from "@/components/layout/user-nav";
import { Notifications } from "@/components/layout/notifications";
import { Connections } from "@/components/layout/connections";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trophy } from "lucide-react";
import { CartProvider } from "@/hooks/use-cart";
import { ShoppingCart } from "@/components/store/shopping-cart";
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins' 
});


function AppHeader() {
  const { isMobile } = useSidebar();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          {isMobile && <SidebarTrigger className="mr-2" />}
           <Link href="/" className="flex items-center gap-2 mr-6" aria-label="SpotIn Athlete Hub Home">
            <Trophy className="h-7 w-7 text-primary" />
            <span className="font-headline text-xl font-semibold text-primary">SpotIn</span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Connections />
          <Notifications />
          <UserNav />
          <ShoppingCart />
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  if (pathname === '/login') {
    return (
       <html lang="en" suppressHydrationWarning>
        <body className={`${inter.variable} ${poppins.variable} font-body antialiased`} suppressHydrationWarning>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            themes={['light', 'dark', 'system', 'professional', 'bw']}
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </body>
      </html>
    )
  }
  
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-body antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          themes={['light', 'dark', 'system', 'professional', 'bw']}
        >
        <CartProvider>
          <SidebarProvider defaultOpen={true}>
            <div className="flex min-h-screen flex-col">
              <AppHeader />
              <div className="flex flex-1">
                <Sidebar
                  variant="sidebar" // "sidebar", "floating", "inset"
                  collapsible="icon" // "icon", "offcanvas", "none"
                  className="border-r"
                >
                  <SidebarHeader className="p-4 justify-center items-center hidden md:flex">
                     <Link href="/" className="flex items-center gap-2" aria-label="SpotIn Athlete Hub Home">
                      <Trophy className="h-8 w-8 text-sidebar-primary group-data-[collapsible=icon]:h-7 group-data-[collapsible=icon]:w-7 transition-all" />
                      <span className="font-headline text-2xl font-semibold text-sidebar-primary group-data-[collapsible=icon]:hidden">
                        SpotIn
                      </span>
                    </Link>
                  </SidebarHeader>
                  <SidebarContent className="p-2">
                    <ScrollArea className="h-full">
                      <SidebarMenu>
                        {navLinks.map((link) => (
                          <SidebarMenuItem key={link.href}>
                            <Link href={link.href}>
                              <SidebarMenuButton
                                asChild={false} // Render as button for proper ARIA
                                isActive={link.isActive ? link.isActive(pathname) : pathname === link.href}
                                className="w-full justify-start"
                                tooltip={{ children: link.label, side: "right", align: "center" }}
                              >
                                <link.icon className="mr-2 h-5 w-5" />
                                <span className="truncate">{link.label}</span>
                              </SidebarMenuButton>
                            </Link>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </ScrollArea>
                  </SidebarContent>
                </Sidebar>
                <SidebarInset className="flex-1 bg-background">
                  <main className="container mx-auto p-4 sm:p-6 lg:p-8 flex-1">
                    {children}
                  </main>
                </SidebarInset>
              </div>
            </div>
          </SidebarProvider>
        </CartProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
