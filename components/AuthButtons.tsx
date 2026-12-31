"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Github, LogOut, LayoutDashboard } from "lucide-react";
import { toast } from "next-toast";
import { signIn, signOut, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AuthButtons() {
  const { data: session, isPending } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleGitHubLogin = async () => {
    setIsLoading(true);
    try {
      await signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      });
    } catch (err) {
      console.error("GitHub sign-in error:", err);
      toast.error("Failed to start GitHub sign-in.");
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Signed out successfully");
            router.push("/");
            router.refresh();
          },
          onError: () => {
            toast.error("Failed to sign out. Please try again.");
          },
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isPending || isLoading) {
    return (
      <Button disabled variant="outline" size="sm" className="gap-2">
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
        <span className="hidden sm:inline">Loading...</span>
      </Button>
    );
  }

  if (session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="default" size="sm" asChild className="gap-2">
          <Link href="/dashboard">
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
        </Button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => void handleSignOut()}
              aria-label="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Sign out</TooltipContent>
        </Tooltip>
      </div>
    );
  }

  return (
    <Button
      onClick={() => void handleGitHubLogin()}
      size="sm"
      className="gap-2"
    >
      <Github className="h-3.5 w-3.5" />
      <span>Sign in</span>
    </Button>
  );
}
