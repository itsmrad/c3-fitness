import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border bg-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <div className="text-2xl font-black italic tracking-tighter flex items-center gap-1">
                <span className="text-cyan">C3</span><span className="text-red">FITNESS</span>
              </div>
            </Link>
            <p className="text-muted-foreground max-w-sm mt-4">
              A premium fitness facility dedicated to helping you challenge yourself, stay consistent, and create the best version of you.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-red transition-colors">Programs</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-red transition-colors">Coaches</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-red transition-colors">Membership</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-red transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Station Road, Bankura</li>
              <li>West Bengal 722101, India</li>
              <li>hello@c3fitness.com</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} C3 Fitness. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
