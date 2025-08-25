
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useRef, useEffect } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ClipboardList, User, Shield, Target, Award, Phone, Home, Upload, Loader2, PartyPopper, Users, BarChart2, Mail, Cake, VenetianMask } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip, Bar } from 'recharts';
import { cn } from "@/lib/utils";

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

  photo: z.any().refine((file) => !file || (file instanceof File && file.size <= 4 * 1024 * 1024), `Max image size is 4MB.`).optional(),
  photoUrl: z.string().optional(), // To store the preview URL
});

type TrialRegistrationForm = z.infer<typeof trialRegistrationSchema>;

const sports = ["Soccer", "Basketball", "Handball", "Cricket", "Baseball", "Tennis", "Swimming", "Athletics", "Sepak Takraw"];

// Mock data for initial registrations
const mockRegistrations: TrialRegistrationForm[] = [
    {
        fullName: "Priya Singh",
        age: 17,
        gender: "Female",
        sport: "Basketball",
        position: "Shooting Guard",
        email: "priya.singh@example.com",
        phone: "9876543210",
        address: "12, MG Road, Bangalore, India",
        currentClub: "Bangalore Blasters Youth",
        previousAchievements: "U-16 State Champion\nMVP of the City Tournament",
        photoUrl: "https://placehold.co/100x100.png?r=1"
    },
    {
        fullName: "Rahul Verma",
        age: 19,
        gender: "Male",
        sport: "Cricket",
        position: "Fast Bowler",
        email: "rahul.verma@example.com",
        phone: "9876543211",
        address: "45, Marine Drive, Mumbai, India",
        currentClub: "Mumbai Colts",
        previousAchievements: "Best Bowler U-19 Zonal Tournament",
        photoUrl: "https://placehold.co/100x100.png?r=2"
    },
    {
        fullName: "Anjali Menon",
        age: 16,
        gender: "Female",
        sport: "Tennis",
        position: "Singles",
        email: "anjali.menon@example.com",
        phone: "9123456789",
        address: "78, Anna Salai, Chennai, India",
        currentClub: "Chennai Tennis Academy",
        previousAchievements: "State Level U-18 Runner-up",
        photoUrl: "https://placehold.co/100x100.png?r=3"
    },
     {
        fullName: "Rishi Sharma",
        age: 21,
        gender: "Male",
        sport: "Sepak Takraw",
        position: "Tekong",
        email: "rishi.sharma@example.com",
        phone: "9988776655",
        address: "Kochi, Kerala",
        currentClub: "CUSAT Sepak Takraw Team",
        previousAchievements: "All-India University National Player",
        photoUrl: "https://placehold.co/100x100.png?a=user"
    }
];

const RegistrationAnalytics = ({ registrations }: { registrations: TrialRegistrationForm[] }) => {
    const dataBySport = sports.map(sport => ({
        sport,
        count: registrations.filter(r => r.sport === sport).length
    })).filter(s => s.count > 0);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2"><BarChart2 /> Registration Analytics</CardTitle>
                <CardDescription>A quick overview of all trial registrations.</CardDescription>
            </CardHeader>
            <CardContent>
                <h3 className="font-semibold text-lg mb-2">Registrations by Sport</h3>
                 <div className="h-[300px] w-full">
                    <ResponsiveContainer>
                        <BarChart data={dataBySport} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="sport" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                            <Tooltip
                                contentStyle={{
                                    background: "hsl(var(--background))",
                                    border: "1px solid hsl(var(--border))",
                                    borderRadius: "var(--radius)"
                                }}
                            />
                            <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Registrations"/>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}

const RegistrationCard = ({ registration }: { registration: TrialRegistrationForm }) => {
    
    const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value?: string | number }) => {
        if (!value) return null;
        return (
            <div className="flex items-start gap-3 text-sm">
                <Icon className="w-4 h-4 text-muted-foreground mt-1" />
                <div>
                    <p className="text-muted-foreground">{label}</p>
                    <p className="font-medium whitespace-pre-wrap">{value}</p>
                </div>
            </div>
        )
    };

    return (
    <Dialog>
        <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4 flex gap-4 items-center">
                <Avatar className="h-16 w-16">
                    <AvatarImage src={registration.photoUrl} alt={registration.fullName} data-ai-hint="athlete avatar" />
                    <AvatarFallback>{registration.fullName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-bold text-lg">{registration.fullName}, {registration.age}</p>
                    <div className="flex flex-wrap gap-2 my-1">
                        <Badge variant="secondary">{registration.sport}</Badge>
                        {registration.position && <Badge variant="outline">{registration.position}</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground">{registration.email}</p>
                </div>
                <DialogTrigger asChild>
                    <Button size="sm" variant="outline">View Details</Button>
                </DialogTrigger>
            </CardContent>
        </Card>

        <DialogContent className="max-w-2xl">
            <DialogHeader>
                <DialogTitle className="text-2xl font-headline">Registration Details</DialogTitle>
            </DialogHeader>
            <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-4 flex flex-col items-center text-center">
                    <Avatar className="h-32 w-32 border-4 border-primary">
                        <AvatarImage src={registration.photoUrl} alt={registration.fullName} data-ai-hint="athlete avatar" />
                        <AvatarFallback className="text-4xl">{registration.fullName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-bold mt-3">{registration.fullName}</h3>
                </div>
                <div className="md:col-span-8 space-y-4">
                    <DetailItem icon={Target} label="Sport" value={`${registration.sport} ${registration.position ? `(${registration.position})` : ''}`} />
                     <div className="grid grid-cols-2 gap-4">
                        <DetailItem icon={Cake} label="Age" value={registration.age} />
                        <DetailItem icon={VenetianMask} label="Gender" value={registration.gender} />
                    </div>
                    <DetailItem icon={Mail} label="Email" value={registration.email} />
                    <DetailItem icon={Phone} label="Phone" value={registration.phone} />
                    <DetailItem icon={Home} label="Address" value={registration.address} />
                    <DetailItem icon={Shield} label="Current Club/Team" value={registration.currentClub} />
                    <DetailItem icon={Award} label="Achievements" value={registration.previousAchievements} />
                </div>
            </div>
        </DialogContent>
    </Dialog>
    )
}

export default function TrialRegistrationPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrations, setRegistrations] = useState<TrialRegistrationForm[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    // Load mock data on initial render
    setRegistrations(mockRegistrations);
  }, []);

  const form = useForm<TrialRegistrationForm>({
    resolver: zodResolver(trialRegistrationSchema),
    defaultValues: {
      fullName: "",
      age: '' as any,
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
  
  const processFile = (file: File) => {
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "Image Too Large",
          description: "Please select an image smaller than 4MB.",
        });
        form.setValue('photo', undefined);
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

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) processFile(file);
  };
  
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };


  const onSubmit = (data: TrialRegistrationForm) => {
    setIsSubmitting(true);

    const newData = { ...data, photoUrl: imagePreview || `https://placehold.co/100x100.png?t=${Date.now()}` };

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Registration Successful!",
        description: `${data.fullName}'s application has been submitted and added to the list below.`,
      });
      setRegistrations(prev => [newData, ...prev]);
      setIsSubmitting(false);
      form.reset();
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }, 1500);
  };
  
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
                     <div 
                        className={cn(
                          "flex flex-col items-center gap-4 border-2 border-dashed rounded-lg p-6 transition-colors",
                          isDragging && "border-primary bg-primary/10"
                        )}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                      >
                         <Avatar className="h-32 w-32 border-4 border-primary">
                            <AvatarImage src={imagePreview ?? undefined} alt="Avatar preview" />
                            <AvatarFallback>
                                <Upload className="w-8 h-8 text-muted-foreground" />
                            </AvatarFallback>
                        </Avatar>
                        <div className="text-center">
                           <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                               Click to Upload Photo
                           </Button>
                           <p className="text-sm text-muted-foreground mt-2">or drag and drop an image here</p>
                           <p className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF up to 4MB</p>
                        </div>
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
                                    <FormMessage className="text-center !mt-2" />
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
      
      <section className="space-y-6">
          <h2 className="font-headline text-3xl font-bold flex items-center">
              <Users className="w-8 h-8 mr-3 text-primary" />
              Recent Registrations
          </h2>
          
           {registrations.length > 0 && <RegistrationAnalytics registrations={registrations} />}

          {registrations.length > 0 ? (
              <div className="space-y-4">
                  {registrations.map((reg, index) => (
                      <RegistrationCard key={index} registration={reg} />
                  ))}
              </div>
          ) : (
            <Card>
                <CardContent className="p-10 text-center">
                    <p className="text-muted-foreground">No registrations have been submitted yet.</p>
                </CardContent>
            </Card>
          )}
      </section>

    </div>
  );
}
