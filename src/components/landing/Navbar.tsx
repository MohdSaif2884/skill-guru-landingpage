import { GraduationCap, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Course", href: "#courses", hasDropdown: true },
  { label: "Blog", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="container flex items-center justify-between py-6">
        <a href="#home" className="flex items-center gap-2 text-foreground">
          <span className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold">SkillGuru</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="flex items-center gap-1 text-sm font-medium text-foreground/85 hover:text-primary transition-colors"
              >
                {l.label}
                {l.hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button variant="mint" size="pill" className="hidden sm:inline-flex">
            Sign Up
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full bg-secondary text-foreground"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden container pb-6">
          <ul className="flex flex-col gap-2 rounded-2xl bg-card p-4 border border-border">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 rounded-lg text-foreground/90 hover:bg-secondary"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <Button variant="mint" size="pill" className="mt-2 sm:hidden">
              Sign Up
            </Button>
          </ul>
        </div>
      )}
    </header>
  );
};
