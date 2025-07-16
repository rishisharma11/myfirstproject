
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
import { Trophy, ArrowLeft, Loader2, MailCheck } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type AuthView = "login" | "signup" | "forgotPassword" | "resetPassword";

export default function AuthenticationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [authView, setAuthView] = useState<AuthView>('login');
  
  // State for all form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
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

  const handleForgotPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    toast({
      title: "Sending Reset Email...",
      description: "This will take a moment.",
    });
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setAuthView('resetPassword');
      toast({
        title: "Email Sent!",
        description: "A verification code has been sent to your email.",
      });
    }, 1500);
  };
  
  const handleResetPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    toast({
      title: "Resetting Password...",
    });
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setAuthView('login');
      toast({
        title: "Password Reset Successfully!",
        description: "You can now log in with your new password.",
      });
    }, 1500);
  };


  const renderContent = () => {
    switch(authView) {
      case 'forgotPassword':
        return (
          <>
            <Button variant="ghost" onClick={() => setAuthView('login')} className="absolute top-6 left-6">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
            </Button>
            <CardHeader>
              <CardTitle className="text-2xl">Forgot Password</CardTitle>
              <CardDescription>
                Enter your email and we'll send you a code to reset your password.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-forgot">Email</Label>
                  <Input id="email-forgot" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send Reset Code"}
                </Button>
              </form>
            </CardContent>
          </>
        );
      case 'resetPassword':
        return (
           <>
            <Button variant="ghost" onClick={() => setAuthView('forgotPassword')} className="absolute top-6 left-6">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <CardHeader className="text-center">
              <MailCheck className="w-16 h-16 text-primary mx-auto mb-2" />
              <CardTitle className="text-2xl">Check Your Email</CardTitle>
              <CardDescription>
                We've sent a 6-digit code to <span className="font-semibold text-foreground">{email}</span>. The code expires shortly, so please enter it below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleResetPassword} className="space-y-4">
                 <div className="space-y-2">
                  <Label htmlFor="code">Verification Code</Label>
                  <Input id="code" type="text" placeholder="123456" required value={code} onChange={(e) => setCode(e.target.value)} />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Reset Password & Login"}
                </Button>
              </form>
            </CardContent>
          </>
        );
      default:
        return (
          <Tabs defaultValue={authView} onValueChange={(v) => setAuthView(v as AuthView)} className="w-full">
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
                    <Input id="email-login" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Label htmlFor="password-login">Password</Label>
                      <Button variant="link" type="button" onClick={() => setAuthView('forgotPassword')} className="ml-auto p-0 h-auto text-sm">
                        Forgot your password?
                      </Button>
                    </div>
                    <Input id="password-login" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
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
                      <Input id="name-signup" placeholder="Alex Johnson" required value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email-signup">Email</Label>
                      <Input id="email-signup" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password-signup">Password</Label>
                      <Input id="password-signup" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                       {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Create Account"}
                    </Button>
                  </form>
              </CardContent>
            </TabsContent>
          </Tabs>
        )
    }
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
        <div className="p-8 relative">
          {renderContent()}
          {authView !== 'forgotPassword' && authView !== 'resetPassword' && (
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
          )}
        </div>
      </Card>
    </div>
  )
}
