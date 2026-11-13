import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { type Project } from "@/content/publication";
export function ProjectGallery({ entries }: { entries: Project[] }) {
  return <div className="grid gap-8 md:grid-cols-2">{entries.filter(p => p.publicationApproved).map(p => <article key={p.slug} className="overflow-hidden rounded-2xl border border-border bg-card"><img src={p.image} alt={p.imageAlt} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover" /><div className="p-6"><p className="eyebrow text-violet">{p.eventType}{p.place ? ` · ${p.place}` : ""}</p><h2 className="mt-3 text-2xl font-bold text-primary">{p.title}</h2><p className="mt-3 text-muted-foreground">{p.description}</p>{p.reactionApproved && p.clientReaction && <blockquote className="mt-5 border-l-2 border-gold pl-4">{p.clientReaction}</blockquote>}<Button variant="link" className="mt-5 p-0 text-violet" asChild><Link to="/" hash="aanvraag">Vraag een vergelijkbaar feest aan <ArrowRight /></Link></Button></div></article>)}</div>;
}
