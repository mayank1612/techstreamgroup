import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import logoMachineries from "@/assets/logo-machineries.jpeg";
import logoChocolate from "@/assets/logo-chocolate.jpg";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/why-us", label: "Why Choose Us" },
  { to: "/testimonials", label: "Testimonials" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [companiesOpen, setCompaniesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src={logoMachineries}
            alt="Techstream Group"
            className="h-10 w-auto object-contain"
          />
          <span className="hidden font-display text-lg font-bold tracking-tight text-foreground sm:inline">
            Techstream<span className="text-accent"> Group</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setCompaniesOpen(true)}
            onMouseLeave={() => setCompaniesOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Our Companies
              <ChevronDown className="h-4 w-4" />
            </button>
            {companiesOpen && (
              <div className="absolute right-0 top-full w-72 pt-2">
                <div className="overflow-hidden rounded-lg border border-border bg-card shadow-xl animate-fade-in">
                  <Link
                    to="/chocolate"
                    className="flex items-center gap-3 border-b border-border px-4 py-3 transition-colors hover:bg-muted"
                  >
                    <img src={logoChocolate} alt="" className="h-10 w-10 shrink-0 object-contain" />
                    <div>
                      <div className="font-semibold text-foreground">Techstream Chocolate Solutions</div>
                      <div className="text-xs text-muted-foreground">Chocolate processing equipment</div>
                    </div>
                  </Link>
                  <Link
                    to="/machineries"
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted"
                  >
                    <img src={logoMachineries} alt="" className="h-10 w-10 shrink-0 object-contain" />
                    <div>
                      <div className="font-semibold text-foreground">Techstream Machineries</div>
                      <div className="text-xs text-muted-foreground">Heavy industrial machinery</div>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>
          <a
            href="#contact"
            className="ml-2 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Contact
          </a>
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container mx-auto flex flex-col gap-1 px-4 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border pt-2">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Our Companies
              </div>
              <Link
                to="/chocolate"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                Techstream Chocolate Solutions
              </Link>
              <Link
                to="/machineries"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                Techstream Machineries
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
