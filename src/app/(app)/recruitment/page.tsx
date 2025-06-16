"use client";

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { matchAthletesToOpportunities, type MatchAthletesToOpportunitiesInput, type MatchAthletesToOpportunitiesOutput } from '@/ai/flows/match-athletes-to-opportunities';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Sparkles, Target, UserCheck, Briefcase } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  athleteProfile: z.string().min(10, "Athlete profile JSON must be at least 10 characters."),
  opportunityDetails: z.string().min(10, "Opportunity details JSON must be at least 10 characters."),
});

type FormData = z.infer<typeof formSchema>;

const defaultAthleteProfile = `{
  "name": "Jane Doe",
  "sport": "Volleyball",
  "position": "Setter",
  "experienceYears": 5,
  "heightCm": 178,
  "keySkills": ["accurate setting", "team leadership", "court vision", "strong serve"],
  "locationPreference": "West Coast, USA",
  "contractType": "Professional"
}`;

const defaultOpportunityDetails = `{
  "teamName": "Bay Area Spikers",
  "sport": "Volleyball",
  "positionRequired": "Setter",
  "experienceLevel": "3+ years professional",
  "location": "San Francisco, CA",
  "contractOffered": "2-year professional contract",
  "teamCulture": "Competitive, collaborative, focus on player development"
}`;


export default function RecruitmentPage() {
  const { toast } = useToast();
  const [matchResult, setMatchResult] = useState<MatchAthletesToOpportunitiesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      athleteProfile: defaultAthleteProfile,
      opportunityDetails: defaultOpportunityDetails,
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setMatchResult(null);
    try {
      const input: MatchAthletesToOpportunitiesInput = {
        athleteProfile: data.athleteProfile,
        opportunityDetails: data.opportunityDetails,
      };
      const result = await matchAthletesToOpportunities(input);
      setMatchResult(result);
      toast({
        title: "Match Assessed",
        description: "AI has evaluated the match successfully.",
      });
    } catch (error) {
      console.error("Error matching athletes to opportunities:", error);
      toast({
        variant: "destructive",
        title: "Matching Error",
        description: "Could not assess match. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <Briefcase className="w-10 h-10 mr-3" /> Recruitment Hub
        </h1>
        <p className="text-muted-foreground mb-6">Utilize AI-powered tools to find the perfect match between athletes and opportunities.</p>
      </section>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center">
            <Target className="w-7 h-7 mr-2 text-accent" /> Smart Matchmaking
          </CardTitle>
          <CardDescription>
            Enter athlete profile and opportunity details (in JSON format) to get an AI-powered match assessment.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="athleteProfile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold">Athlete Profile (JSON)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste athlete profile JSON here..."
                          className="min-h-[200px] font-code text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Include skills, stats, preferences, etc.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="opportunityDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold">Opportunity Details (JSON)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste opportunity details JSON here..."
                          className="min-h-[200px] font-code text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Include requirements, location, team info, etc.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-5 w-5" />
                )}
                Assess Match
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isLoading && (
        <div className="text-center py-6">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-3" />
          <p className="text-muted-foreground">AI is assessing the match...</p>
        </div>
      )}

      {matchResult && !isLoading && (
        <Card className="mt-8 bg-gradient-to-br from-background to-secondary/50 shadow-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center text-primary">
              <UserCheck className="w-7 h-7 mr-2" /> Match Assessment Result
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Match Score</Label>
              <div className="flex items-center gap-3 mt-1">
                <Progress value={matchResult.matchScore} className="w-full h-4" />
                <span className="text-2xl font-bold text-primary">{matchResult.matchScore}%</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Justification</Label>
              <div className="p-4 mt-1 bg-muted rounded-md border">
                <p className="text-foreground/90 whitespace-pre-wrap">{matchResult.justification}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
