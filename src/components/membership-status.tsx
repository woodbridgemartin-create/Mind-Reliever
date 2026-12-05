import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui";
export function MembershipStatus() {
  return <section aria-label="Membership status" className="flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><ShieldCheck className="mt-1 size-5 shrink-0 text-primary" /><div><h2 className="text-sm font-bold">Membership</h2><p className="mt-1 text-sm text-muted-foreground">No verified subscription or trial is connected.</p></div></div><Button asChild variant="outline" size="sm"><Link to="/subscription">Membership details<ArrowRight /></Link></Button></section>;
}
