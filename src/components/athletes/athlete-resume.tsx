
"use client";

import React from 'react';
import type { Athlete } from '@/types';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Globe, GraduationCap, History, Mail, Medal, Trophy, User, Zap, QrCode as QrCodeIcon, Ruler, Weight, Calendar, CheckCircle } from 'lucide-react';
import QRCode from "react-qr-code";
import { cn } from '@/lib/utils';

const ResumeSection = ({ title, icon: Icon, children, className }: { title: string, icon: React.ElementType, children: React.ReactNode, className?: string }) => (
    <section className={cn("mb-6", className)}>
        <h2 className="text-lg font-bold text-primary mb-3 flex items-center border-b pb-2">
            <Icon className="w-5 h-5 mr-3" />
            {title}
        </h2>
        <div className="space-y-2 text-sm text-foreground/90">
            {children}
        </div>
    </section>
);

export function AthleteResume({ athlete, fullUrl }: { athlete: Athlete; fullUrl: string }) {
  const contactEmail = athlete.recruitmentInfo?.split('Contact: ')[1] || 'N/A';

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-2xl print:shadow-none print:border-none">
        <CardContent className="p-8 print:p-0">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-center gap-6 mb-8 pb-6 border-b-2">
                <Image 
                    src={athlete.profilePictureUrl} 
                    alt={athlete.name}
                    width={128} 
                    height={128}
                    className="rounded-full border-4 border-primary object-cover aspect-square"
                    data-ai-hint="athlete portrait"
                />
                <div className="flex-1 text-center sm:text-left">
                    <h1 className="text-4xl font-bold font-headline text-primary">{athlete.name}</h1>
                    <p className="text-xl text-muted-foreground font-medium">{athlete.sport} {athlete.position && `- ${athlete.position}`}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-muted-foreground mt-2">
                        {contactEmail !== 'N/A' && <span className="flex items-center"><Mail className="w-3 h-3 mr-1.5" /> {contactEmail}</span>}
                        <span className="flex items-center"><Globe className="w-3 h-3 mr-1.5" /> {athlete.location}</span>
                        {athlete.age && <span className="flex items-center"><Calendar className="w-3 h-3 mr-1.5" /> {athlete.age} Years Old</span>}
                    </div>
                </div>
                {fullUrl && (
                    <div className="text-center hidden sm:block">
                        <div className="bg-white p-2 rounded-lg border">
                            <QRCode value={fullUrl} size={80} level="L" />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1.5 font-semibold flex items-center gap-1 justify-center">
                            <QrCodeIcon className="w-3 h-3" /> Live Profile
                        </p>
                    </div>
                )}
            </header>

            <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="md:col-span-2">
                    <ResumeSection title="Profile Summary" icon={User}>
                       <p className="text-sm leading-relaxed">{athlete.bio || "No biography provided."}</p>
                    </ResumeSection>

                    {athlete.keyStats && athlete.keyStats.length > 0 && (
                        <ResumeSection title="Key Statistics" icon={Trophy}>
                            <ul className="space-y-2 text-sm columns-1 sm:columns-2">
                                {athlete.keyStats.map(stat => (
                                    <li key={stat.label} className="flex justify-between items-center bg-muted/50 p-2 rounded-md">
                                        <span className="text-muted-foreground">{stat.label}</span>
                                        <span className="font-bold text-lg text-primary">{stat.value}</span>
                                    </li>
                                ))}
                            </ul>
                        </ResumeSection>
                    )}

                    {athlete.achievements && athlete.achievements.length > 0 && (
                        <ResumeSection title="Achievements" icon={Medal}>
                            <ul className="list-disc list-inside space-y-1 columns-1 sm:columns-2">
                                {athlete.achievements.map(ach => <li key={ach}>{ach}</li>)}
                            </ul>
                        </ResumeSection>
                    )}

                    <ResumeSection title="Career History" icon={History}>
                        <ul className="space-y-4">
                            {athlete.currentClub && (
                                <li className="relative pl-5">
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                    <h3 className="font-semibold text-base">{athlete.currentClub}</h3>
                                    <p className="text-muted-foreground text-xs font-semibold">CURRENT</p>
                                </li>
                            )}
                            {athlete.previousExperience?.map((exp, index) => (
                                <li key={index} className="relative pl-5">
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-muted-foreground"></div>
                                    <h3 className="font-semibold text-base">{exp.team}</h3>
                                    <p className="text-muted-foreground text-xs font-semibold">{exp.period}</p>
                                    {exp.achievements && exp.achievements.length > 0 && (
                                        <ul className="list-disc list-inside text-xs mt-1 pl-2 text-muted-foreground">
                                            {exp.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </ResumeSection>
                    
                    {athlete.academicBackground && athlete.academicBackground.length > 0 && (
                        <ResumeSection title="Education" icon={GraduationCap}>
                            {athlete.academicBackground.map((edu, index) => (
                                <div key={index} className="relative pl-5">
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-muted-foreground"></div>
                                    <h3 className="font-semibold text-base">{edu.institution}</h3>
                                    <p className="text-muted-foreground">{edu.degree}</p>
                                    <p className="text-muted-foreground text-xs font-semibold">{edu.period}</p>
                                </div>
                            ))}
                        </ResumeSection>
                    )}
                </div>

                {/* Right Column */}
                <div className="md:col-span-1 space-y-6">
                    {athlete.skills && athlete.skills.length > 0 && (
                        <ResumeSection title="Key Skills" icon={Zap} className="mb-0">
                            <div className="flex flex-wrap gap-1.5">
                                {athlete.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                            </div>
                        </ResumeSection>
                    )}
                    {athlete.certificates && athlete.certificates.length > 0 && (
                        <ResumeSection title="Certifications" icon={CheckCircle} className="mb-0">
                            <ul className="space-y-2">
                                {athlete.certificates.map((cert, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${cert.verified ? 'text-green-500' : 'text-muted-foreground'}`} />
                                        <div>
                                            <p className="font-semibold leading-tight">{cert.name}</p>
                                            <p className="text-xs text-muted-foreground">{cert.issuingBody}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </ResumeSection>
                    )}
                    {athlete.physicalStats && (athlete.physicalStats.height || athlete.physicalStats.weight) && (
                        <ResumeSection title="Physical Attributes" icon={User} className="mb-0">
                            <div className="grid grid-cols-2 gap-4">
                                {athlete.physicalStats.height && 
                                    <div className="text-center p-2 bg-muted/50 rounded-md">
                                        <Ruler className="w-5 h-5 mx-auto text-muted-foreground mb-1"/>
                                        <p className="font-bold text-sm">{athlete.physicalStats.height}</p>
                                        <p className="text-xs text-muted-foreground">Height</p>
                                    </div>
                                }
                               {athlete.physicalStats.weight && 
                                    <div className="text-center p-2 bg-muted/50 rounded-md">
                                        <Weight className="w-5 h-5 mx-auto text-muted-foreground mb-1"/>
                                        <p className="font-bold text-sm">{athlete.physicalStats.weight}</p>
                                        <p className="text-xs text-muted-foreground">Weight</p>
                                    </div>
                                }
                            </div>
                        </ResumeSection>
                    )}
                </div>
            </main>
             {fullUrl && (
                <div className="text-center mt-8 sm:hidden">
                    <div className="bg-white p-2 rounded-lg border inline-block">
                        <QRCode value={fullUrl} size={100} level="L" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-semibold flex items-center gap-1 justify-center">
                        <QrCodeIcon className="w-3 h-3" /> Scan for Live Profile
                    </p>
                </div>
            )}
        </CardContent>
    </Card>
  );
}
