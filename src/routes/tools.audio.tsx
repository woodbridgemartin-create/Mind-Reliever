import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, AudioLines, Clock3, FileAudio, Info } from "lucide-react";
import { Badge, Card, PageHeader } from "@/components/ui";
import { relaxationAudio } from "@/data/exercises";

export const Route = createFileRoute("/tools/audio")({
  head: () => ({
    meta: [
      { title: "Relaxation audio · Mind Reliever" },
      { name: "description", content: "Clearly labelled sample audio cards for future guided relaxation and soundscapes." },
      { property: "og:title", content: "Relaxation audio · Mind Reliever" },
      { property: "og:description", content: "An honest preview of relaxation audio planned for Mind Reliever." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AudioPage,
});

function AudioPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/tools/relaxation" className="mb-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground"><ArrowLeft className="size-4" />Relaxation studio</Link>
      <PageHeader eyebrow="Relaxation audio" title="A quieter listening space, in preparation." description="These sample cards show what is planned. No audio files are connected yet, so there are no misleading play buttons." />
      <div className="mb-6 flex items-start gap-3 rounded-xl bg-sand/55 p-4 text-xs leading-5 text-sand-foreground"><Info className="mt-0.5 size-4 shrink-0" /><p><span className="font-bold">Current availability:</span> audio is not included in this local version. The guided written practices in the relaxation studio are fully available now.</p></div>
      <div className="grid gap-4 md:grid-cols-3">{relaxationAudio.map((audio) => <Card key={audio.id} className="flex min-h-[18rem] flex-col p-6"><div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary"><AudioLines className="size-5" /></div><Badge className="mt-5 w-fit bg-muted text-muted-foreground">Sample · not available</Badge><h2 className="mt-4 font-display text-2xl">{audio.name}</h2><p className="mt-2 flex-1 text-xs leading-5 text-muted-foreground">{audio.description}</p><div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-[10px] font-semibold text-muted-foreground"><span className="flex items-center gap-1"><Clock3 className="size-3" />{audio.duration} min planned</span><FileAudio className="size-4" /></div></Card>)}</div>
      <p className="mt-6 text-center text-[10px] leading-5 text-muted-foreground">The exercise data model already supports a genuine audio URL when a licensed file is added later.</p>
    </div>
  );
}
