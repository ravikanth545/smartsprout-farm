import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Sprout, Trash2 } from "lucide-react";
import { useFarms, useDeleteFarm } from "@/hooks/use-farms";
import { useLang } from "@/lib/i18n";
import { cropById, districtById } from "@/lib/agri/data";
import { Page, Card } from "@/components/app/Page";
import { Loading } from "@/components/app/States";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
export const Route = createFileRoute("/_authenticated/farms/")({ head: () => ({ meta: [{ title: "My farms — RAITHU MITRA" }, { name: "description", content: "Manage your farm plans." }, { property: "og:title", content: "My farms — RAITHU MITRA" }, { property: "og:description", content: "Manage your farm plans." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }), component: Farms });
function Farms() {
 const { lang, l } = useLang(); const te = lang === "te"; const q = useFarms(); const del = useDeleteFarm();
 if (q.isLoading) return <Loading />;
 return <Page title={te ? "నా పొలాలు" : "My farms"} actions={<Button asChild><Link to="/farms/new"><Plus className="h-4 w-4" />{te ? "కొత్త పొలం" : "Add farm"}</Link></Button>}>
 <div className="grid gap-4 md:grid-cols-2">{q.data?.map(f => <Card key={f.id}><div className="flex items-center gap-3"><Sprout className="h-8 w-8 text-primary" /><div className="min-w-0 flex-1"><h2 className="truncate text-lg font-bold">{f.name}</h2><p className="text-sm text-muted-foreground">{l(districtById(f.details.district)?.name ?? { en:"Unknown district",te:"జిల్లా" })} · {f.details.acres} {te ? "ఎకరాలు" : "acres"}</p></div><Button variant="ghost" size="icon" aria-label={te ? "పొలం తొలగించండి" : "Delete farm"} onClick={() => { if (window.confirm(te ? "ఈ పొలం ప్రణాళిక తొలగించాలా?" : "Delete this farm plan?")) del.mutate(f.id, { onError: () => toast.error("Couldn't delete farm") }); }}><Trash2 className="h-4 w-4" /></Button></div><p className="mt-4 font-semibold">{cropById(f.crop_id)?.name[lang] ?? (te ? "పంట ఎంచుకోలేదు" : "No crop selected")}</p><div className="mt-5 flex flex-wrap gap-2"><Button asChild><Link to="/farms/$farmId/crops" params={{ farmId: f.id }}>{te ? "ప్రణాళిక చూడండి" : "View plan"}</Link></Button><Button asChild variant="outline"><Link to="/farms/$farmId/details" params={{ farmId: f.id }}>{te ? "వివరాలు మార్చండి" : "Edit details"}</Link></Button></div></Card>)}</div>
 {!q.data?.length && <div className="py-16 text-center"><Sprout className="mx-auto h-12 w-12 text-primary" /><p className="mt-4">{te ? "ఇంకా పొలాలు లేవు." : "No farms yet."}</p><Button asChild className="mt-4"><Link to="/farms/new">{te ? "పొలం జోడించండి" : "Add a farm"}</Link></Button></div>}
 </Page>;
}
