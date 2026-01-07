"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Loader2, Github, LogOut, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AuthButtons() {
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const handleGitHubLogin = async () => {
    setIsLoading(true);
    await signIn("github", { callbackUrl: "/dashboard" });
  };

  const handleSignOut = async () => {
    try {
      if (session?.user) {
        // Optional: Log the logout action
        await fetch("/api/logAction", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user: { ...session.user },
            action: "logout",
          }),
        });
      }
    } catch (err) {
      console.error("Error logging logout:", err);
    } finally {
      await signOut({ callbackUrl: "/" });
    }
  };

  // 1. Loading State
  if (status === "loading" || isLoading) {
    return (
      <Button disabled variant="outline" className="gap-2 rounded-md px-3">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Please wait...</span>
      </Button>
    );
  }

  // 2. Logged In State
  if (session?.user) {
    return (
      <TooltipProvider>
        <div className="flex items-center gap-2">
          {/* Dashboard Button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="group flex py-2 items-center gap-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300"
                asChild
              >
                <Link href="/dashboard" className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4 text-indigo-500" />
                  <span className="font-medium">
                    {session.user.name?.split(" ")[0] || "Dashboard"}
                  </span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Go to Dashboard</TooltipContent>
          </Tooltip>

          {/* Logout Button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="group flex py-2 text-white items-center gap-2 border-zinc-200 dark:border-zinc-800 bg-red-500 dark:bg-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Logout</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Sign out</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    );
  }

  // 3. Logged Out State (Clean GitHub Button)
  return (
    <Button
      onClick={handleGitHubLogin}
      disabled={isLoading}
      variant="outline"
      size="sm"
      className="group flex py-2 items-center gap-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300"
      >
      <Github className="h-4 w-4" />
      Sign in with GitHub
    </Button>
  );
}
