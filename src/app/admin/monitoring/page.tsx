
"use client";

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Server, Zap, BarChartHorizontal, Bug } from 'lucide-react';
import { format, subMinutes, subHours } from 'date-fns';

type Status = 'Operational' | 'Degraded' | 'Outage';
type ErrorStatus = 'Unresolved' | 'Resolved' | 'Investigating';

const getStatusStyles = (status: Status) => {
  switch (status) {
    case 'Operational': return 'bg-green-100 text-green-800 border-green-200';
    case 'Degraded': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Outage': return 'bg-red-100 text-red-800 border-red-200';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const getErrorStatusStyles = (status: ErrorStatus) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'Investigating': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Unresolved': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

const mockPageSpeedData = [
  { name: 'Homepage', loadTime: 1.2 },
  { name: 'Profile', loadTime: 2.1 },
  { name: 'Newsfeed', loadTime: 1.8 },
  { name: 'Athletes', loadTime: 2.5 },
  { name: 'Store', loadTime: 3.1 },
];

const mockErrorRateData = [
  { date: '2024-07-01', errors: 5 },
  { date: '2024-07-02', errors: 2 },
  { date: '2024-07-03', errors: 8 },
  { date: '2024-07-04', errors: 3 },
  { date: '2024-07-05', errors: 1 },
  { date: '2024-07-06', errors: 0 },
  { date: '2024-07-07', errors: 4 },
];

const staticDate = new Date('2024-07-15T10:00:00Z');
const mockErrorLogs = [
    { id: 'err1', message: 'APIError: 503 - Service Unavailable', service: 'auth-service', status: 'Resolved', lastSeen: staticDate, occurrences: 12 },
    { id: 'err2', message: 'TypeError: Cannot read properties of undefined (reading \'map\')', service: 'frontend-app', status: 'Investigating', lastSeen: subMinutes(staticDate, 10), occurrences: 5 },
    { id: 'err3', message: 'DatabaseError: Connection refused', service: 'database-main', status: 'Unresolved', lastSeen: subMinutes(staticDate, 30), occurrences: 1 },
    { id: 'err4', message: 'PaymentError: Invalid UPI ID format', service: 'payment-gateway', status: 'Resolved', lastSeen: subHours(staticDate, 2), occurrences: 28 },
];

const StatusCard = ({ title, status, lastChecked }: { title: string, status: Status, lastChecked: string }) => (
    <Card>
        <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">{title}</CardTitle>
            <CardDescription>Last checked: {lastChecked}</CardDescription>
        </CardHeader>
        <CardContent>
            <Badge className={`text-base ${getStatusStyles(status)}`}>{status}</Badge>
        </CardContent>
    </Card>
);

const CustomTooltip = ({ active, payload, label, unit = '' }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/90 p-2 border rounded-md shadow-lg">
          <p className="font-bold">{`${label}`}</p>
          <p className="text-sm text-primary">{`${payload[0].value}${unit}`}</p>
        </div>
      );
    }
    return null;
  };

export default function MonitoringPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Server className="w-6 h-6 text-primary" />
            Live System Status
          </CardTitle>
          <CardDescription>
            Real-time monitoring of all critical platform services.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatusCard title="Website Uptime" status="Operational" lastChecked="Just now" />
            <StatusCard title="API Health" status="Operational" lastChecked="Just now" />
            <StatusCard title="Database" status="Degraded" lastChecked="2 min ago" />
            <StatusCard title="Payment Gateway" status="Operational" lastChecked="1 min ago" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                    <BarChartHorizontal className="w-6 h-6 text-primary" />
                    Page Speed & Performance
                </CardTitle>
                <CardDescription>Average load times for key application pages.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={mockPageSpeedData} layout="vertical" margin={{ left: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" width={80} tickLine={false} axisLine={false} />
                        <Tooltip content={<CustomTooltip unit="s" />} cursor={{ fill: 'hsl(var(--muted))' }} />
                        <Bar dataKey="loadTime" name="Load Time (s)" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                    <Zap className="w-6 h-6 text-primary" />
                    Error Rate
                </CardTitle>
                <CardDescription>5xx server errors over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={mockErrorRateData} margin={{ right: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tickFormatter={(val) => format(new Date(val), 'MMM d')} />
                        <YAxis allowDecimals={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Area type="monotone" dataKey="errors" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.2)" />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Bug className="w-6 h-6 text-primary" />
            Error & Bug Tracking
          </CardTitle>
          <CardDescription>
            Aggregated logs of recent platform errors.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Error</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Occurrences</TableHead>
                <TableHead className="text-right">Last Seen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockErrorLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs max-w-sm truncate">{log.message}</TableCell>
                  <TableCell><Badge variant="outline">{log.service}</Badge></TableCell>
                  <TableCell>
                    <Badge className={getErrorStatusStyles(log.status)}>{log.status}</Badge>
                  </TableCell>
                  <TableCell>{log.occurrences}</TableCell>
                  <TableCell className="text-right">{format(log.lastSeen, "Pp")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
