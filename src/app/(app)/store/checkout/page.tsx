
"use client";

import React, { useState, useMemo } from 'react';
import { useCart, type CartItem } from '@/hooks/use-cart';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ArrowLeft, Lock, ShoppingBag, Loader2, QrCode, Star } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


const checkoutSchema = z.object({
  // Shipping Information
  email: z.string().email({ message: "Please enter a valid email." }),
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  address: z.string().min(5, { message: "Please enter a valid address." }),
  city: z.string().min(2, { message: "Please enter a valid city." }),
  state: z.string().min(2, { message: "Please enter a valid state or province." }),
  zipCode: z.string().min(4, { message: "Please enter a valid postal code." }),
  country: z.string().min(2, { message: "Please enter a valid country." }),

  // Payment Information
  upiId: z.string().regex(/^[a-zA-Z0-9.\-_]+@[a-zA-Z]+$/, {
    message: "Please enter a valid UPI ID (e.g., yourname@bank).",
  }),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

// MOCK DATA - In a real app, this would come from user data
const MOCK_USER_CREDIT_POINTS = 1250; 

const MOCK_SHIPPING_COST = 5.00;
const MOCK_TAX_RATE = 0.08; // 8%
const VALID_DISCOUNT_CODE = "PRO20";
const DISCOUNT_RATE = 0.20; // 20%

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [creditDiscount, setCreditDiscount] = useState(0);
  const [creditsApplied, setCreditsApplied] = useState(false);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: '',
      fullName: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA',
      upiId: '',
    },
  });
  
  const subtotal = total;
  const taxes = useMemo(() => (subtotal - discount - creditDiscount) * MOCK_TAX_RATE, [subtotal, discount, creditDiscount]);
  const finalTotal = useMemo(() => subtotal - discount - creditDiscount + MOCK_SHIPPING_COST + taxes, [subtotal, discount, creditDiscount, taxes]);

  const creditOffer = useMemo(() => {
    return items.map(item => item.creditPointOffer).find(offer => offer !== undefined);
  }, [items]);

  const canApplyCredits = useMemo(() => {
    return creditOffer && MOCK_USER_CREDIT_POINTS >= creditOffer.pointsRequired;
  }, [creditOffer]);


  const handleApplyDiscount = () => {
    if (discountCode.toUpperCase() === VALID_DISCOUNT_CODE) {
      setDiscount(subtotal * DISCOUNT_RATE);
      toast({
        title: "Discount Applied!",
        description: `20% off has been applied to your order.`,
      });
    } else {
      setDiscount(0);
      toast({
        variant: "destructive",
        title: "Invalid Code",
        description: "The discount code you entered is not valid.",
      });
    }
  };
  
  const handleApplyCredits = () => {
    if (!canApplyCredits || !creditOffer) return;
    const discountAmount = subtotal * (creditOffer.discountPercentage / 100);
    setCreditDiscount(discountAmount);
    setCreditsApplied(true);
    toast({
      title: "Credits Redeemed!",
      description: `${creditOffer.pointsRequired} points used for a ${creditOffer.discountPercentage}% discount.`,
    });
  };


  const onSubmit = (data: CheckoutFormData) => {
    setIsProcessing(true);
    console.log("Placing order with data:", data);
    toast({
      title: "Placing Order...",
      description: "Please wait while we process your payment.",
    });

    // Simulate network request
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Order Placed Successfully!",
        description: "Thank you for your purchase. A confirmation has been sent to your email.",
      });
      clearCart();
       // In a real app, you'd redirect to an order confirmation page
       // for now, we can redirect to the store page.
       window.location.href = '/store';
    }, 2000);
  };
  
  if (items.length === 0 && !isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <ShoppingBag className="w-24 h-24 text-muted-foreground mb-4" />
        <h1 className="font-headline text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild>
          <Link href="/store">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="link" asChild className="p-0 mb-6">
        <Link href="/store">
          <ArrowLeft className="mr-2 h-4 w-4"/>
          Back to Store
        </Link>
      </Button>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Forms Section */}
        <div className="lg:col-span-7">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Shipping Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl><Input placeholder="you@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl><Input placeholder="123 Main St" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <FormField control={form.control} name="city" render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl><Input placeholder="New York" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="state" render={({ field }) => (
                      <FormItem>
                        <FormLabel>State / Province</FormLabel>
                        <FormControl><Input placeholder="NY" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="zipCode" render={({ field }) => (
                      <FormItem>
                        <FormLabel>ZIP / Postal Code</FormLabel>
                        <FormControl><Input placeholder="10001" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2">
                    <Lock className="w-5 h-5 text-muted-foreground"/>
                    Payment Details
                  </CardTitle>
                  <CardDescription>All transactions are secure and encrypted.</CardDescription>
                </CardHeader>
                 <CardContent className="space-y-4">
                   <FormField control={form.control} name="upiId" render={({ field }) => (
                    <FormItem>
                      <FormLabel>UPI ID</FormLabel>
                      <FormControl>
                        <Input placeholder="yourname@bank" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">
                        OR
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-2">
                    <Label>Scan to Pay</Label>
                    <div className="p-4 bg-white rounded-lg border">
                      <QrCode className="w-32 h-32" />
                    </div>
                    <p className="text-xs text-muted-foreground">Use any UPI app</p>
                  </div>
                 </CardContent>
              </Card>
              
               <Button type="submit" size="lg" className="w-full" disabled={isProcessing}>
                {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lock className="mr-2 h-4 w-4" />}
                Pay ${finalTotal.toFixed(2)} with UPI
              </Button>
            </form>
          </Form>
        </div>

        {/* Order Summary Section */}
        <div className="lg:col-span-5">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Accordion type="single" collapsible defaultValue="item-1">
                <AccordionItem value="item-1">
                  <AccordionTrigger>{items.length} items in cart</AccordionTrigger>
                  <AccordionContent>
                     <ul className="space-y-4 max-h-64 overflow-y-auto pr-2">
                        {items.map((item) => (
                          <li key={item.id} className="flex items-center gap-4">
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              width={64}
                              height={64}
                              className="rounded-md object-cover border"
                            />
                            <div className="flex-1">
                              <p className="font-medium line-clamp-1">{item.name}</p>
                              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                          </li>
                        ))}
                      </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
             
              <Separator />

              <div>
                <Label htmlFor="discount-code">Discount Code</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    id="discount-code"
                    placeholder="Enter PRO20"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="font-code"
                  />
                  <Button type="button" variant="secondary" onClick={handleApplyDiscount}>Apply</Button>
                </div>
              </div>
              
               {canApplyCredits && (
                <div>
                    <Label>Credit Point Offer</Label>
                    <div className="mt-1 p-3 bg-primary/10 rounded-lg border border-primary/20">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-primary flex items-center gap-1.5"><Star className="w-4 h-4" /> Credit Offer</p>
                                <p className="text-sm text-muted-foreground">Use {creditOffer?.pointsRequired} points for {creditOffer?.discountPercentage}% off</p>
                            </div>
                            <Button size="sm" onClick={handleApplyCredits} disabled={creditsApplied}>Apply</Button>
                        </div>
                    </div>
                </div>
              )}
              
              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span className="text-muted-foreground">Discount (20%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                {creditDiscount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span className="text-muted-foreground">Credit Discount ({creditOffer?.discountPercentage}%)</span>
                    <span>-${creditDiscount.toFixed(2)}</span>
                  </div>
                )}
                 <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>${MOCK_SHIPPING_COST.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxes</span>
                  <span>${taxes.toFixed(2)}</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
