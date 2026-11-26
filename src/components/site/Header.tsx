import { serviceLinks } from "@/content/local-services";
import { actCategories } from "@/content/acts";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo-sfeermakers.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/acts", label: "Sfeeracts" },
  { to: "/diensten", label: "Diensten" },
  { to: "/acts-in-beeld", label: "Acts in beeld" },
  { to: "/zakelijk-samenwerken", label: "Zakelijk" },
  { to: "/hoe-het-werkt", label: "Hoe het werkt" },
  { to: "/over-ons", label: "Over ons" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header({ onCta, solid = false }: { onCta?: () => void; solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || solid ? "bg-night/90 shadow-soft backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
        <Link
          to="/"
          hash="top"
          aria-label="De Sfeermakers Evenementen, naar boven"
          className="shrink-0"
        >
          <img
            src={logo}
            alt="De Sfeermakers Evenementen"
            width={505}
            height={267}
            className="h-11 w-auto sm:h-14"
          />
        </Link>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-3 xl:flex">
          {NAV.map((n) =>
            n.to === "/diensten" ? (
              <div key={n.label} className="flex items-center">
                <Link
                  to="/diensten"
                  className="font-display text-sm font-semibold text-night-foreground/85 hover:text-gold"
                >
                  Diensten
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Dienstenmenu openen"
                      className="text-night-foreground hover:bg-night-foreground/10"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="max-h-[75svh] overflow-y-auto">
                    <DropdownMenuItem asChild>
                      <Link to="/acts">Alle acts</Link>
                    </DropdownMenuItem>
                    {actCategories.map((c) => (
                      <DropdownMenuItem key={c.slug} asChild>
                        <Link to="/diensten/$category" params={{ category: c.slug }}>
                          {c.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <p className="px-2 py-2 text-xs font-semibold text-muted-foreground">
                      Ook voor jouw feest
                    </p>
                    {serviceLinks.map((l) => (
                      <DropdownMenuItem key={l.to} asChild>
                        <Link to={l.to}>{l.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Link
                key={n.label}
                to={n.to}
                className="font-display text-sm font-semibold text-night-foreground/85 transition-colors hover:text-gold"
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          {onCta ? (
            <>
              <Button variant="gold" size="pill" onClick={onCta} className="hidden sm:inline-flex">
                Vraag entertainment aan <ArrowRight />
              </Button>
              <Button
                variant="gold"
                size="sm"
                onClick={onCta}
                className="rounded-full px-4 sm:hidden"
              >
                Aanvragen
              </Button>
            </>
          ) : (
            <Button variant="gold" size="pill" asChild>
              <Link to="/" hash="aanvraag" search={{ request: "act", choice: "help" }}>
                <span className="hidden sm:inline">Vraag entertainment aan</span>
                <span className="sm:hidden">Aanvragen</span>
                <ArrowRight className="hidden sm:block" />
              </Link>
            </Button>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                aria-label="Menu openen"
                className="grid h-11 w-11 place-items-center rounded-full text-night-foreground hover:bg-night-foreground/10 xl:hidden"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="overflow-y-auto border-sidebar-border bg-night text-night-foreground"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <img src={logo} alt="" className="mt-2 h-16 w-auto self-start" />
              <nav aria-label="Mobiel menu" className="mt-6 flex flex-col">
                {NAV.map((n) => (
                  <div key={n.label}>
                    <Link
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="block border-b border-sidebar-border py-4 font-display text-lg font-semibold hover:text-gold"
                    >
                      {n.label}
                    </Link>
                    {n.to === "/diensten" && (
                      <div className="border-b border-sidebar-border pb-2 pl-4">
                        <Link
                          to="/acts"
                          onClick={() => setOpen(false)}
                          className="flex min-h-11 items-center text-sm font-semibold text-gold"
                        >
                          Alle acts
                        </Link>
                        {actCategories.map((c) => (
                          <Link
                            key={c.slug}
                            to="/diensten/$category"
                            params={{ category: c.slug }}
                            onClick={() => setOpen(false)}
                            className="flex min-h-11 items-center gap-2 text-sm text-night-foreground/85 hover:text-gold"
                          >
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold" />
                            {c.name}
                          </Link>
                        ))}
                        <p className="py-3 text-xs font-semibold text-gold">Ook voor jouw feest</p>
                        {serviceLinks.map((l) => (
                          <Link
                            key={l.to}
                            to={l.to}
                            onClick={() => setOpen(false)}
                            className="flex min-h-11 items-center gap-2 text-sm text-night-foreground/85 hover:text-gold"
                          >
                            <ArrowRight className="h-3.5 w-3.5 text-gold" />
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              {onCta ? (
                <Button
                  variant="gold"
                  size="xl"
                  className="mt-8 w-full"
                  onClick={() => {
                    setOpen(false);
                    onCta();
                  }}
                >
                  Vraag entertainment aan <ArrowRight />
                </Button>
              ) : (
                <Button variant="gold" size="xl" className="mt-8 w-full" asChild>
                  <Link
                    to="/"
                    hash="aanvraag"
                    search={{ request: "act" }}
                    onClick={() => setOpen(false)}
                  >
                    Vraag entertainment aan <ArrowRight />
                  </Link>
                </Button>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
