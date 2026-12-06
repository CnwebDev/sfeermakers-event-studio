import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Beheer inloggen | De Sfeermakers" },
      { name: "description", content: "Log in op de beveiligde beheerdersomgeving van De Sfeermakers." },
      { property: "og:title", content: "Beheer inloggen | De Sfeermakers" },
      { property: "og:description", content: "Log in op de beveiligde beheerdersomgeving van De Sfeermakers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <main className="grid min-h-screen place-items-center bg-cream px-4">
      <form
        className="w-full max-w-sm rounded-3xl bg-card p-8 shadow-card ring-1 ring-border"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          setBusy(false);
          if (error) {
            setError("Inloggen mislukt. Controleer je e-mailadres en wachtwoord.");
            return;
          }
          navigate({ to: "/admin", replace: true });
        }}
      >
        <p className="eyebrow text-violet">De Sfeermakers</p>
        <h1 className="mt-2 text-2xl font-extrabold text-primary">Beheer inloggen</h1>
        <div className="mt-6 space-y-4">
          <div>
            <Label htmlFor="email">E-mailadres</Label>
            <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2" />
          </div>
          <div>
            <Label htmlFor="password">Wachtwoord</Label>
            <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2" />
          </div>
        </div>
        {error && <p className="mt-4 text-sm text-destructive" role="alert">{error}</p>}
        <Button type="submit" variant="brand" className="mt-6 w-full" disabled={busy}>
          {busy ? "Bezig…" : "Inloggen"}
        </Button>
        <Link to="/" className="mt-4 block text-center text-sm text-muted-foreground hover:text-primary">
          Terug naar de website
        </Link>
      </form>
    </main>
  );
}
