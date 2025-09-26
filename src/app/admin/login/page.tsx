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
import { Loader2, Shield, Trophy, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';

const ADMIN_PASSWORD = "password"; // This should be an environment variable in a real app

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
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
      <Card className="shadow-2xl">
        <CardHeader>
          <CardTitle>Administrator Login</CardTitle>
          <CardDescription>
            Please enter the administrator password to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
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
      </Card>
      <div className="text-center mt-4">
          <Button variant="link" asChild>
              <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Site</Link>
          </Button>
      </div>
    </div>
  );
}
