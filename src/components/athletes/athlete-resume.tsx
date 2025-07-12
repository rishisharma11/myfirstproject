
"use client";

import React from 'react';
import type { Athlete } from '@/types';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, GraduationCap, History, Mail, Medal, Phone, Trophy, User, Zap, QrCode as QrCodeIcon } from 'lucide-react';
import QRCode from "react-qr-code";

const ResumeSection = ({ title, icon: Icon, children }: { title: string, icon: React.ElementType, children: React.ReactNode }) => (
    <section className="mb-6">
        <h2 className="text-xl font-bold text-primary mb-2 flex items-center">
            <Icon className="w-5 h-5 mr-2" />
            {title}
        </h2>
        <div className="pl-7 space-y-2 text-sm">
            {children}
        </div>
    </section>
);

export function AthleteResume({ athlete, fullUrl }: { athlete: Athlete; fullUrl: string }) {
  return (
    <Card className="w-full max-w-4xl mx-auto shadow-2xl print:shadow-none print:border-none">
        <CardContent className="p-8 print:p-0">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-center gap-6 mb-8 pb-6 border-b">
                <Image 
                    src={athlete.profilePictureUrl} 
                    alt={athlete.name}
                    width={128} 
                    height={128}
                    className="rounded-full border-4 border-primary object-cover"
                    data-ai-hint="athlete portrait"
                />
                <div className="flex-1 text-center sm:text-left">
                    <h1 className="text-4xl font-bold font-headline">{athlete.name}</h1>
                    <p className="text-xl text-muted-foreground">{athlete.sport} - {athlete.position}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-xs text-muted-foreground mt-2">
                        <span className="flex items-center"><Mail className="w-3 h-3 mr-1.5" /> {athlete.recruitmentInfo?.split('Contact: ')[1] || 'No contact info'}</span>
                        <span className="flex items-center"><Globe className="w-3 h-3 mr-1.5" /> {athlete.location}</span>
                        {athlete.age && <span className="flex items-center"><User className="w-3 h-3 mr-1.5" /> Age: {athlete.age}</span>}
                    </div>
                </div>
                <div className="text-center hidden sm:block">
                     <div style={{ background: 'white', padding: '8px', borderRadius: '8px' }}>
                        <QRCode value={fullUrl} size={80} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-semibold flex items-center gap-1 justify-center">
                        <QrCodeIcon className="w-3 h-3" /> Scan for Live Profile
                    </p>
                </div>
            </header>

            <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="md:col-span-2">
                    <ResumeSection title="Profile Summary" icon={User}>
                       <p className="text-sm">{athlete.bio}</p>
                    </ResumeSection>

                    <ResumeSection title="Career History" icon={History}>
                        <ul className="space-y-4">
                            {athlete.currentClub && (
                                <li>
                                    <h3 className="font-semibold">Current: {athlete.currentClub}</h3>
                                </li>
                            )}
                            {athlete.previousExperience?.map((exp, index) => (
                                <li key={index}>
                                    <h3 className="font-semibold">{exp.team}</h3>
                                    <p className="text-muted-foreground">{exp.period}</p>
                                    {exp.achievements && (
                                        <ul className="list-disc list-inside text-xs pl-2">
                                            {exp.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </ResumeSection>
                    
                    <ResumeSection title="Education" icon={GraduationCap}>
                        {athlete.academicBackground?.map((edu, index) => (
                            <div key={index}>
                                <h3 className="font-semibold">{edu.institution}</h3>
                                <p className="text-muted-foreground">{edu.degree} - {edu.period}</p>
                            </div>
                        ))}
                    </ResumeSection>

                </div>

                {/* Right Column */}
                <div className="md:col-span-1 space-y-6">
                    <div>
                        <h2 className="text-xl font-bold text-primary mb-2 flex items-center">
                            <Zap className="w-5 h-5 mr-2" />
                            Key Skills
                        </h2>
                        <div className="flex flex-wrap gap-1">
                            {athlete.skills?.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                        </div>
                    </div>
                     <div>
                        <h2 className="text-xl font-bold text-primary mb-2 flex items-center">
                            <Trophy className="w-5 h-5 mr-2" />
                            Key Statistics
                        </h2>
                        <ul className="space-y-1 text-sm">
                            {athlete.keyStats?.map(stat => (
                                <li key={stat.label} className="flex justify-between">
                                    <span>{stat.label}:</span>
                                    <span className="font-semibold">{stat.value}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-primary mb-2 flex items-center">
                            <Medal className="w-5 h-5 mr-2" />
                            Achievements
                        </h2>
                        <ul className="list-disc list-inside text-sm space-y-1">
                            {athlete.achievements?.map(ach => <li key={ach}>{ach}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-primary mb-2 flex items-center">
                            <User className="w-5 h-5 mr-2" />
                            Physical Attributes
                        </h2>
                        <ul className="space-y-1 text-sm">
                           {athlete.physicalStats?.height && <li>Height: {athlete.physicalStats.height}</li>}
                           {athlete.physicalStats?.weight && <li>Weight: {athlete.physicalStats.weight}</li>}
                           {athlete.dominantHandOrFoot && <li>Dominant: {athlete.dominantHandOrFoot}</li>}
                        </ul>
                    </div>
                </div>
            </main>
             <div className="text-center mt-8 sm:hidden">
                 <div style={{ background: 'white', padding: '8px', borderRadius: '8px', display: 'inline-block' }}>
                    <QRCode value={fullUrl} size={100} />
                </div>
                <p className="text-xs text-muted-foreground mt-2 font-semibold flex items-center gap-1 justify-center">
                    <QrCodeIcon className="w-3 h-3" /> Scan for Live Profile
                </p>
            </div>
        </CardContent>
    </Card>
  );
}
