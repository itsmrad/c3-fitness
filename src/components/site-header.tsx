import Link from "next/link";
import { Menu } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <img src="/c3-logo.png" alt="C3 Fitness" className="h-10 w-auto object-contain" />
          </Link>
          <nav className="hidden md:flex items-center gap-6 font-medium text-sm text-muted-foreground uppercase tracking-widest">
            <Link href="#programs" className="hover:text-red transition-colors">Programs</Link>
            <Link href="#classes" className="hover:text-red transition-colors">Classes</Link>
            <Link href="#about" className="hover:text-red transition-colors">About Us</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/join" className="hidden md:inline-flex items-center justify-center bg-red px-6 py-2.5 text-sm font-bold text-white uppercase tracking-wider transition-all hover:bg-red/90 border border-red hover:shadow-[0_0_15px_rgba(224,33,39,0.5)]">
            JOIN NOW
          </Link>
          <button className="md:hidden p-2 text-foreground">
            <Menu className="size-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
