
"use client";

import React, { useState, useEffect } from 'react';
import type { Order } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Package, Truck, Calendar, ShoppingBag, Hash, Loader2 } from 'lucide-react';
import { format, addDays } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';

const getStatusStyles = (status: Order['status']) => {
  switch (status) {
    case 'Delivered':
      return 'bg-green-100 text-green-700 border-green-300';
    case 'Shipped':
      return 'bg-blue-100 text-blue-700 border-blue-300';
    case 'Processing':
      return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-300';
  }
};


export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const today = new Date();
    const mockOrdersData: Order[] = [
      {
        id: 'ORD-2024-78901',
        date: new Date(2024, 6, 25),
        items: [
          { id: 'p1', name: 'Pro-Performance Running Tee', quantity: 1, price: 39.99, imageUrl: 'https://placehold.co/400x300.png?p=1' },
          { id: 'p2', name: 'Flex-Fit Training Shorts', quantity: 1, price: 44.99, imageUrl: 'https://placehold.co/400x300.png?p=2' },
        ],
        total: 84.98,
        status: 'Delivered',
        estimatedDelivery: new Date(2024, 6, 29),
      },
      {
        id: 'ORD-2024-78902',
        date: new Date(2024, 7, 10),
        items: [
          { id: 'p4', name: 'Adjustable Dumbbell Set (5-50 lbs)', quantity: 1, price: 199.99, imageUrl: 'https://placehold.co/400x300.png?p=4' },
        ],
        total: 199.99,
        status: 'Shipped',
        estimatedDelivery: addDays(today, 2),
      },
      {
        id: 'ORD-2024-78903',
        date: today,
        items: [
          { id: 'p7', name: 'Vented Sports Cap', quantity: 2, price: 24.99, imageUrl: 'https://placehold.co/400x300.png?p=7' },
          { id: 'p8', name: 'Resistance Band Kit', quantity: 1, price: 19.99, imageUrl: 'https://placehold.co/400x300.png?p=8' },
        ],
        total: 69.97,
        status: 'Processing',
        estimatedDelivery: addDays(today, 5),
      },
    ];
    setOrders(mockOrdersData);
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
       <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <Package className="w-10 h-10 mr-3" />
          My Orders
        </h1>
        <p className="text-muted-foreground mb-6">Review your order history, track shipments, and manage returns.</p>
      </section>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id} className="shadow-md">
              <CardHeader className="bg-muted/50 rounded-t-lg p-4 flex flex-col sm:flex-row justify-between sm:items-center">
                <div>
                  <CardTitle className="font-headline text-lg font-semibold flex items-center gap-2">
                    <Hash className="w-4 h-4 text-muted-foreground" /> Order ID: {order.id}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4" /> Ordered on {format(order.date, 'PPP')}
                  </CardDescription>
                </div>
                <Badge variant="outline" className={`mt-2 sm:mt-0 py-1 px-3 text-sm ${getStatusStyles(order.status)}`}>
                  {order.status}
                </Badge>
              </CardHeader>
              <CardContent className="p-4">
                <ul className="divide-y divide-border">
                  {order.items.map(item => (
                    <li key={item.id} className="flex items-center gap-4 py-4">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="rounded-md object-cover border"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-right">${(item.price * item.quantity).toFixed(2)}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="bg-muted/50 rounded-b-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-primary" />
                    <span className="font-medium">Estimated Arrival:</span> 
                    {format(order.estimatedDelivery, 'PPP')}
                  </p>
                </div>
                 <div className="w-full sm:w-auto text-right">
                    <p className="text-sm text-muted-foreground">Total Bill</p>
                    <p className="text-xl font-bold text-primary">${order.total.toFixed(2)}</p>
                 </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-10 text-center">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-headline text-xl font-semibold mb-2">No Orders Yet</h3>
            <p className="text-muted-foreground">Looks like you haven't placed any orders. Let's change that!</p>
            <Button asChild className="mt-4">
              <Link href="/store">Go to Marketplace</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
