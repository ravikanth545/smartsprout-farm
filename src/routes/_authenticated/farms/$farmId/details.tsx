import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Page } from "@/components/app/Page";
import { FarmForm } from "@/components/app/FarmForm";
import { useSaveFarm } from "@/hooks/use-farms";
import { useFarmPage } from "@/components/app/useFarmPage";
import { useLang } from "@/lib/i18n";
import { FarmMissing, Loading } from "@/components/app/States";

export const Route = createFileRoute("/_authenticated/farms/$farmId/details")({
  head: () => ({ meta: [{ title: "Farm details — RAITHU MITRA" }, { name: "description", content: "Edit your farm details." }, { property: "og:title", content: "Farm details — RAITHU MITRA" }, { property: "og:description", content: "Edit your farm details." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Details,
});

function Details() {
  const { farmId } = Route.useParams();
  const { farm, isLoading } = useFarmPage(farmId);
  const { lang } = useLang();
  const te = lang === "te";
  const save = useSaveFarm();
  const navigate = useNavigate();
  if (isLoading) return <Loading />;
  if (!farm) return <FarmMissing />;
  return (
    <Page title={te ? "పొలం వివరాలు" : "Farm details"} step={{ n: 1, farmId }}>
      <FarmForm initial={farm.details} initialName={farm.name} busy={save.isPending} submitLabel={te ? "సేవ్ చేసి పంటలు చూడండి" : "Save and see crops"}
        onSubmit={(details, name) => save.mutate({ id: farmId, patch: { details, name } }, {
          onSuccess: () => navigate({ to: "/farms/$farmId/crops", params: { farmId } }),
          onError: () => toast.error(te ? "సేవ్ కాలేదు" : "Couldn't save"),
        })} />
    </Page>
  );
}
