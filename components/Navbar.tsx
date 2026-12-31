"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
import AuthButtons from "./AuthButtons";
import { GitHubStars } from "@/components/github-stars";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="backdrop-blur-md sticky top-0 z-50 w-full">
      <nav className="container max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        <Link href="/" className="flex gap-2 items-center">
          <Image src="/image.png" alt="logo" width={40} height={40} />
          <span className="hidden font-bold sm:inline text-3xl">
            Repo Manager
          </span>
        </Link>

        <div className="hidden md:flex gap-4 items-center">
          <GitHubStars />
          <AuthButtons />
          <ModeToggle />
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden">
          <div className="flex items-center gap-4 px-6 py-4 animate-slideDown">
            <AuthButtons />
            <ModeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
