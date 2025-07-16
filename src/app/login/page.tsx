
"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, ArrowRight, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function AuthenticationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleAuthAction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    toast({
      title: "Authenticating...",
      description: "Please wait while we process your request.",
    });

    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Success!",
        description: "Redirecting you to the dashboard.",
      });
      router.push('/'); // Redirect to the main app dashboard
    }, 1500);
  }

  return (
    <div className="w-full max-w-4xl">
      <Card className="grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl">
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r md:flex">
          <div className="absolute inset-0 bg-primary" />
           <Image
            src="https://storage.googleapis.com/aichat-user-images-prod/1865f17a-8531-4a57-b08e-5b161b5c4046"
            alt="Athlete celebrating a victory"
            fill
            className="object-cover"
            data-ai-hint="athlete celebrating"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-0" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            <Trophy className="mr-2 h-7 w-7" />
            SpotIn
          </div>
          <div className="relative z-20 mt-auto">
            <blockquote className="space-y-2">
              <p className="text-lg">
                “This platform transformed my career. The exposure to scouts and the performance analytics are game-changers.”
              </p>
              <footer className="text-sm">Alex Johnson, Pro Basketball Player</footer>
            </blockquote>
          </div>
        </div>
        <div className="p-8">
           <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <CardHeader>
                <CardTitle className="text-2xl">Welcome Back</CardTitle>
                <CardDescription>
                  Enter your credentials to access your account.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAuthAction} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-login">Email</Label>
                    <Input id="email-login" type="email" placeholder="m@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Label htmlFor="password-login">Password</Label>
                      <Link
                        href="#"
                        className="ml-auto inline-block text-sm underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>
                    <Input id="password-login" type="password" required />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                  </Button>
                </form>
              </CardContent>
            </TabsContent>
            <TabsContent value="signup">
               <CardHeader>
                <CardTitle className="text-2xl">Create an Account</CardTitle>
                <CardDescription>
                  Join the elite network of athletes and professionals.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <form onSubmit={handleAuthAction} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name-signup">Full Name</Label>
                      <Input id="name-signup" placeholder="Alex Johnson" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email-signup">Email</Label>
                      <Input id="email-signup" type="email" placeholder="m@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password-signup">Password</Label>
                      <Input id="password-signup" type="password" required />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                       {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Create Account"}
                    </Button>
                  </form>
              </CardContent>
            </TabsContent>
          </Tabs>
           <div className="mt-4 text-center text-sm">
            By continuing, you agree to our{" "}
            <Link href="#" className="underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="underline">
              Privacy Policy
            </Link>
            .
          </div>
        </div>
      </Card>
    </div>
  )
}
