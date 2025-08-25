
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useRef } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ClipboardList, User, Shield, Target, Award, Phone, Home, Upload, Loader2, PartyPopper } from "lucide-react";

const trialRegistrationSchema = z.object({
  fullName: z.string().min(3, { message: "Full name must be at least 3 characters." }),
  age: z.coerce.number().min(10, { message: "You must be at least 10 years old." }).max(100),
  gender: z.string().nonempty({ message: "Please select a gender." }),
  sport: z.string().nonempty({ message: "Please select a sport." }),
  position: z.string().optional(),
  
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  address: z.string().min(10, { message: "Please enter a full address." }),

  currentClub: z.string().optional(),
  previousAchievements: z.string().optional(),

  photo: z.any().refine(file => file?.size <= 4 * 1024 * 1024, `Max image size is 4MB.`).optional(),
});

type TrialRegistrationForm = z.infer<typeof trialRegistrationSchema>;

const sports = ["Soccer", "Basketball", "Handball", "Cricket", "Baseball", "Tennis", "Swimming", "Athletics", "Sepak Takraw"];

export default function TrialRegistrationPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<TrialRegistrationForm>({
    resolver: zodResolver(trialRegistrationSchema),
    defaultValues: {
      fullName: "",
      age: undefined,
      gender: "",
      sport: "",
      position: "",
      email: "",
      phone: "",
      address: "",
      currentClub: "",
      previousAchievements: "",
    },
  });
  
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "Image Too Large",
          description: "Please select an image smaller than 4MB.",
        });
        form.setValue('photo', null);
        setImagePreview(null);
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      form.setValue('photo', file);
    }
  };


  const onSubmit = (data: TrialRegistrationForm) => {
    setIsSubmitting(true);
    console.log("Form data submitted:", data);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Registration Successful!",
        description: "Your application has been submitted. We will be in touch soon.",
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
      form.reset();
      setImagePreview(null);
    }, 2000);
  };
  
  if (isSubmitted) {
    return (
       <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="p-10 text-center">
            <PartyPopper className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="font-headline text-2xl font-semibold mb-2">Thank You for Registering!</h3>
            <p className="text-muted-foreground mb-6">Your trial registration has been received. You will receive a confirmation email shortly with the next steps.</p>
            <Button onClick={() => setIsSubmitted(false)}>Register Another Athlete</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <ClipboardList className="w-10 h-10 mr-3" />
          Trial & Spot Registration
        </h1>
        <p className="text-muted-foreground mb-6">Complete the form below to register for an upcoming trial or event. Please provide accurate and detailed information.</p>
      </section>

      <Card>
         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2"><User /> Personal Details</CardTitle>
                    <CardDescription>This information will be used to identify you during the trial.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div className="flex flex-col items-center gap-4">
                        <div className="relative w-32 h-32 rounded-full border-2 border-dashed flex items-center justify-center bg-muted">
                            {imagePreview ? (
                                <Image src={imagePreview} alt="Avatar preview" layout="fill" className="rounded-full object-cover" />
                            ) : (
                                <Upload className="w-8 h-8 text-muted-foreground" />
                            )}
                        </div>
                        <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                           Upload Photo
                        </Button>
                        <FormField
                            control={form.control}
                            name="photo"
                            render={({ field }) => (
                                <FormItem className="sr-only">
                                    <FormControl>
                                        <Input 
                                            type="file" 
                                            accept="image/png, image/jpeg, image/gif"
                                            ref={fileInputRef}
                                            onChange={handleImageChange}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl><Input placeholder="Alex Johnson" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="age" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Age</FormLabel>
                                <FormControl><Input type="number" placeholder="18" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="gender" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Gender</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Male">Male</SelectItem>
                                        <SelectItem value="Female">Female</SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
                                        <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                </CardContent>

                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2"><Target /> Athletic Profile</CardTitle>
                    <CardDescription>Tell us about your sporting background.</CardDescription>
                </CardHeader>
                 <CardContent className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="sport" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Primary Sport</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a sport" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        {sports.map(sport => <SelectItem key={sport} value={sport}>{sport}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="position" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Position (if applicable)</FormLabel>
                                <FormControl><Input placeholder="e.g., Striker, Point Guard" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                      <FormField control={form.control} name="currentClub" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Current Club/Team (if any)</FormLabel>
                                <FormControl><Input placeholder="e.g., City FC Juniors" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    <FormField control={form.control} name="previousAchievements" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Previous Achievements</FormLabel>
                             <FormControl><Textarea placeholder="List your key achievements, awards, and recognitions..." {...field} rows={4} /></FormControl>
                            <FormDescription>Separate each achievement with a new line.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                 </CardContent>

                 <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2"><Phone /> Contact Information</CardTitle>
                    <CardDescription>How can we reach you with updates about the trial?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl><Input type="tel" placeholder="+1 (555) 123-4567" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                     <FormField control={form.control} name="address" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Address</FormLabel>
                            <FormControl><Textarea placeholder="123 Main Street, Apt 4B, New York, NY 10001, USA" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </CardContent>
                
                <CardContent>
                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Submit Registration
                    </Button>
                </CardContent>
            </form>
         </Form>
      </Card>
    </div>
  );
}

