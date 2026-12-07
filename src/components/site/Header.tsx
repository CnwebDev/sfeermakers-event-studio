import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo-sfeermakers.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/acts", label: "Sfeeracts" },
  { to: "/laat-je-verrassen", label: "Laat je verrassen" },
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
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-5 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className="font-display text-sm font-semibold text-night-foreground/85 transition-colors hover:text-gold"
            >
              {n.label}
            </Link>
          ))}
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
                <span className="sm:inline hidden">Vraag entertainment aan</span>
                <span className="sm:hidden">Aanvragen</span>
                <ArrowRight className="sm:block hidden" />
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
                  <Link
                    key={n.label}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="block border-b border-sidebar-border py-4 font-display text-lg font-semibold hover:text-gold"
                  >
                    {n.label}
                  </Link>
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
                    search={{ request: "act", choice: "help" }}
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
