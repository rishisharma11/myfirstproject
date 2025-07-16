
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

// This page is no longer needed as the newsfeed is on the home page.
// We'll redirect to the home page.
export default function CommunityPageRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="flex items-center justify-center h-full">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
      <p className="ml-4 text-lg">Redirecting to Home Feed...</p>
    </div>
  );
}
