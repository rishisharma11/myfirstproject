
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Shield, Trophy, ArrowLeft, MailCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [authView, setAuthView] = useState<AuthView>("login");

  // State for reset flow
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // This will hold the current password. It's initialized to a default.
  const [adminPassword, setAdminPassword] = useState("password");

  type AuthView = "login" | "forgotPassword" | "resetPassword";

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // Check against the state variable now
      if (password === adminPassword) {
        toast({
          title: "Login Successful",
          description: "Redirecting to the admin dashboard...",
        });
        router.push("/admin/dashboard");
      } else {
        setError("Invalid password. Please try again.");
        setIsLoading(false);
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "The password you entered is incorrect.",
        });
      }
    }, 1000);
  };
  
  const handleForgotPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    toast({ title: "Sending Reset Code..." });
    
    setTimeout(() => {
      setIsLoading(false);
      setAuthView('resetPassword');
      toast({ title: "Email Sent!", description: `A reset code has been sent to ${email}.`});
    }, 1500);
  };

  const handleResetPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    toast({ title: "Resetting Password..." });

    setTimeout(() => {
      setIsLoading(false);
      // Update the admin password state with the new password
      setAdminPassword(newPassword);
      setAuthView('login');
      toast({ title: "Password Reset Successfully!", description: "You can now log in with your new password."});
      // Reset fields
      setPassword('');
      setNewPassword('');
      setCode('');
    }, 1500);
  };
  
  const renderContent = () => {
    switch (authView) {
        case "forgotPassword":
            return (
                 <>
                    <Button variant="ghost" onClick={() => setAuthView('login')} className="absolute top-6 left-6">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
                    </Button>
                    <CardHeader>
                    <CardTitle className="text-2xl">Forgot Password</CardTitle>
                    <CardDescription>
                        Enter your administrator email to receive a password reset code.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <form onSubmit={handleForgotPassword} className="space-y-4">
                        <div className="space-y-2">
                        <Label htmlFor="email-forgot">Email</Label>
                        <Input id="email-forgot" type="email" placeholder="admin@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send Reset Code"}
                        </Button>
                    </form>
                    </CardContent>
                </>
            );
        case "resetPassword":
             return (
                <>
                    <Button variant="ghost" onClick={() => setAuthView('forgotPassword')} className="absolute top-6 left-6">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <CardHeader className="text-center">
                    <MailCheck className="w-16 h-16 text-primary mx-auto mb-2" />
                    <CardTitle className="text-2xl">Check Your Email</CardTitle>
                    <CardDescription>
                        We've sent a 6-digit code to <span className="font-semibold text-foreground">{email}</span>.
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
                        <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Reset Password"}
                        </Button>
                    </form>
                    </CardContent>
                </>
            );
        case "login":
        default:
            return (
                <>
                    <CardHeader>
                    <CardTitle>Administrator Login</CardTitle>
                    <CardDescription>
                        Please enter the administrator password to continue.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                        <div className="flex items-center">
                            <Label htmlFor="password">Password</Label>
                            <Button variant="link" type="button" onClick={() => setAuthView('forgotPassword')} className="ml-auto p-0 h-auto text-sm">
                                Forgot password?
                            </Button>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {error && <p className="text-sm text-destructive">{error}</p>}
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : null}
                        Sign In
                        </Button>
                    </form>
                    </CardContent>
                </>
            );
    }
  }


  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-6">
          <Link href="/" className="flex items-center justify-center gap-2 mb-4" aria-label="Back to Home">
              <Trophy className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-semibold text-primary">SpotIn</span>
          </Link>
          <h1 className="font-headline text-2xl font-bold flex items-center justify-center gap-2">
            <Shield className="w-6 h-6" /> Admin Access
          </h1>
      </div>
      <Card className="shadow-2xl relative">
        {renderContent()}
      </Card>
      <div className="text-center mt-4">
          <Button variant="link" asChild>
              <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Site</Link>
          </Button>
      </div>
    </div>
  );
}
