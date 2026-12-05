import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Page } from "@/components/app/Page";
import { FarmForm, DEFAULT_DETAILS } from "@/components/app/FarmForm";
import { useSaveFarm } from "@/hooks/use-farms";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_authenticated/farms/new")({
  head: () => ({ meta: [{ title: "Add farm — RAITHU MITRA" }, { name: "description", content: "Enter your farm details." }, { property: "og:title", content: "Add farm — RAITHU MITRA" }, { property: "og:description", content: "Enter your farm details." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: NewFarm,
});

function NewFarm() {
  const { lang } = useLang();
  const te = lang === "te";
  const save = useSaveFarm();
  const navigate = useNavigate();
  return (
    <Page title={te ? "పొలం వివరాలు" : "Farm details"} subtitle={te ? "దశ 1 / 6 — మీ పొలం గురించి చెప్పండి" : "Step 1 of 6 — tell us about your farm"}>
      <FarmForm initial={DEFAULT_DETAILS} initialName={te ? "నా పొలం" : "My Farm"} busy={save.isPending} submitLabel={te ? "పంట సలహా చూడండి" : "See crop advice"}
        onSubmit={(details, name) => save.mutate({ patch: { details, name } }, {
          onSuccess: (f) => navigate({ to: "/farms/$farmId/crops", params: { farmId: f.id } }),
          onError: () => toast.error(te ? "సేవ్ కాలేదు, మళ్ళీ ప్రయత్నించండి" : "Couldn't save, please try again"),
        })} />
    </Page>
  );
}
