
"use client";

import Link from "next/link";
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User, Package } from "lucide-react";
import { useState, useEffect } from "react";

const DEFAULT_AVATAR = "https://placehold.co/100x100.png";

export function UserNav() {
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR);
  const router = useRouter();

  useEffect(() => {
    // Load avatar from localStorage on mount
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
      setAvatarUrl(savedAvatar);
    }

    // Listen for changes from other components
    const handleAvatarChange = () => {
      const updatedAvatar = localStorage.getItem('userAvatar');
      setAvatarUrl(updatedAvatar || DEFAULT_AVATAR);
    };

    window.addEventListener('avatarChanged', handleAvatarChange);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener('avatarChanged', handleAvatarChange);
    };
  }, []);

  const handleLogout = () => {
    // Clear any user-specific data from storage
    localStorage.removeItem('userAvatar');
    // Redirect to the login page
    router.push('/login');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={avatarUrl} alt="User Avatar" data-ai-hint="user avatar" />
            <AvatarFallback>SI</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Rishi Sharma</p>
            <p className="text-xs leading-none text-muted-foreground">
              rishi.s@example.com
            </p>
            <p className="text-xs leading-none text-accent font-medium pt-1">
              Athlete
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <Link href="/profile">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
          </Link>
          <Link href="/orders">
            <DropdownMenuItem>
              <Package className="mr-2 h-4 w-4" />
              <span>My Orders</span>
            </DropdownMenuItem>
          </Link>
          <Link href="/settings">
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
