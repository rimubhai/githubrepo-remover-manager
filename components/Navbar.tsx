import Link from "next/link";
import Image from "next/image";
import { ModeToggle } from "./ModeToggle";
import AuthButtons from "./AuthButtons";
import { GitHubStars } from "@/components/github-stars";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 border-x border-hairline px-5 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <Image
            src="/image.png"
            alt="Repo Manager logo"
            width={22}
            height={22}
            className="rounded-sm"
            priority
          />
          <span className="text-sm font-semibold tracking-tight">
            Repo Manager
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex">
            <GitHubStars />
          </div>
          <AuthButtons />
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}
