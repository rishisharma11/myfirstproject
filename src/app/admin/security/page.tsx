
"use client";

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, FileText, UserCog, AlertTriangle, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';

type ActivityLog = {
  id: string;
  adminUser: string;
  action: string;
  target: string;
  timestamp: Date;
  ipAddress: string;
};

const mockActivityLogs: ActivityLog[] = [
  { id: 'log1', adminUser: 'admin@spotin.com', action: 'Suspended User', target: 'jane.d@example.com', timestamp: new Date(), ipAddress: '192.168.1.1' },
  { id: 'log2', adminUser: 'moderator@spotin.com', action: 'Rejected Content', target: 'Post ID #4521', timestamp: new Date(Date.now() - 1000 * 60 * 5), ipAddress: '203.0.113.25' },
  { id: 'log3', adminUser: 'admin@spotin.com', action: 'Deleted Event', target: 'Global Soccer Challenge', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), ipAddress: '192.168.1.1' },
  { id: 'log4', adminUser: 'admin@spotin.com', action: 'Created User', target: 'new.user@example.com', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), ipAddress: '198.51.100.3' },
];

const mockAnomalies = [
    { id: 'anom1', type: 'Stat Manipulation', description: 'Athlete "Alex Johnson" recorded 500% more activity than their weekly average.', severity: 'High' },
    { id: 'anom2', type: 'Fake Profile', description: 'Profile "FreeGearz" matches patterns of known spam accounts.', severity: 'Medium' },
    { id: 'anom3', type: 'Login Anomaly', description: 'Admin login from an unrecognized IP range in a new country.', severity: 'High' },
];

const severityStyles: { [key: string]: string } = {
  High: 'bg-red-100 text-red-800 border-red-200',
  Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Low: 'bg-blue-100 text-blue-800 border-blue-200',
};


export default function SecurityPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <UserCog className="w-6 h-6 text-primary" />
            Admin Activity Logs
          </CardTitle>
          <CardDescription>
            A chronological record of all actions performed within the admin panel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Admin</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead className="text-right">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockActivityLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-medium">{log.adminUser}</TableCell>
                  <TableCell>{log.action}</TableCell>
                  <TableCell className="font-mono text-xs">{log.target}</TableCell>
                  <TableCell>{log.ipAddress}</TableCell>
                  <TableCell className="text-right">{format(log.timestamp, "Pp")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
         <CardFooter>
            <Button variant="outline">Load More Logs</Button>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <ShieldCheck className="w-6 h-6 text-primary" />
              Data Privacy &amp; Compliance
            </CardTitle>
            <CardDescription>Manage GDPR-like rules and user data settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="gdpr-switch" className="font-semibold">
                        "Right to be Forgotten" Policy
                    </Label>
                    <p className="text-sm text-muted-foreground">
                        Allow users to request full deletion of their personal data.
                    </p>
                </div>
                <Switch id="gdpr-switch" />
            </div>
             <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="cookie-switch" className="font-semibold">
                        Cookie Consent Banner
                    </Label>
                    <p className="text-sm text-muted-foreground">
                        Show a cookie consent banner for new visitors.
                    </p>
                </div>
                <Switch id="cookie-switch" defaultChecked />
            </div>
             <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label className="font-semibold">
                        Data Portability
                    </Label>
                    <p className="text-sm text-muted-foreground">
                        Allow users to export their profile data.
                    </p>
                </div>
                 <Button variant="secondary" size="sm">Configure</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <AlertTriangle className="w-6 h-6 text-destructive" />
              Fraud &amp; Anomaly Detection
            </CardTitle>
            <CardDescription>
              AI-powered alerts for suspicious activities on the platform.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockAnomalies.map(anomaly => (
                <div key={anomaly.id} className="p-3 rounded-lg border flex items-start gap-4">
                    <AlertTriangle className={`w-5 h-5 mt-1 ${severityStyles[anomaly.severity]?.split(' ')[1]}`} />
                    <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <h4 className="font-semibold">{anomaly.type}</h4>
                            <Badge variant="outline" className={severityStyles[anomaly.severity]}>
                                {anomaly.severity}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{anomaly.description}</p>
                        <Button variant="link" size="sm" className="p-0 h-auto mt-1">Investigate <ExternalLink className="w-3 h-3 ml-1.5"/></Button>
                    </div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
