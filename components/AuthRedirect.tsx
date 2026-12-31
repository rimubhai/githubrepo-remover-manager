"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { toast } from "next-toast";
import { Card, CardContent } from "@/components/ui/card";

export default function AuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    toast.warning("Authentication required", {
      description: "Redirecting you to the homepage to sign in.",
      duration: 2500,
    });

    const timer = setTimeout(() => {
      router.push("/");
    }, 1800);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md border-border/70">
        <CardContent className="flex flex-col items-center p-8 text-center">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-muted">
            <ShieldAlert className="h-5 w-5 text-foreground" />
          </div>
          <h2 className="text-xl font-semibold tracking-tight">
            Sign in required
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We couldn&apos;t verify an active session. Redirecting you to the
            homepage.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Redirecting...</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
