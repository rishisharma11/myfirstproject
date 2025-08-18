
"use client"

import { useTheme } from "next-themes"
import { Sun, Moon, Laptop, ShieldCheck, Lock, Bell, EyeOff, Gem, Palette } from "lucide-react"
import { useState, useEffect } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true)
  }, [])


  return (
    <div className="space-y-8 max-w-3xl mx-auto">
       <header>
        <h1 className="font-headline text-4xl font-bold text-primary">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account settings, privacy, and application preferences.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-accent" />
            Security & Privacy
          </CardTitle>
          <CardDescription>
            Control your account security and data visibility.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="2fa-switch" className="font-semibold flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Two-Factor Authentication (2FA)
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                        Add an extra layer of security to your account.
                    </p>
                </div>
                <Button variant="outline" className="mt-2 sm:mt-0">Enable 2FA</Button>
            </div>
            
             <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="profile-visibility-switch" className="font-semibold flex items-center gap-2">
                         <EyeOff className="w-4 h-4" />
                        Private Profile
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                        Only allow connections and verified scouts to see your full profile.
                    </p>
                </div>
                <Switch id="profile-visibility-switch" />
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="notification-switch" className="font-semibold flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        Marketing Emails
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                        Receive emails about new features and special offers.
                    </p>
                </div>
                <Switch id="notification-switch" defaultChecked />
            </div>

        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize the look and feel of the application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="theme-selector">Theme</Label>
            <p className="text-sm text-muted-foreground mb-2">
                Select the theme for the application.
            </p>
            {!mounted ? (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
               <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <Button
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => setTheme("light")}
                >
                  <Sun className="mr-2 h-4 w-4" />
                  Light
                </Button>
                <Button
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => setTheme("dark")}
                >
                  <Moon className="mr-2 h-4 w-4" />
                  Dark
                </Button>
                <Button
                  variant={theme === "professional" ? "default" : "outline"}
                  onClick={() => setTheme("professional")}
                >
                  <Gem className="mr-2 h-4 w-4" />
                  Professional
                </Button>
                 <Button
                  variant={theme === "bw" ? "default" : "outline"}
                  onClick={() => setTheme("bw")}
                >
                  <Palette className="mr-2 h-4 w-4" />
                  B & W
                </Button>
                <Button
                  variant={theme === "system" ? "default" : "outline"}
                  onClick={() => setTheme("system")}
                >
                  <Laptop className="mr-2 h-4 w-4" />
                  System
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
