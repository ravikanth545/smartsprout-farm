import { createFileRoute } from "@tanstack/react-router";
import { Page, Card } from "@/components/app/Page";
import { useLang } from "@/lib/i18n";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [
    { title: "Help — RAITHU MITRA" }, { name: "description", content: "How RAITHU MITRA recommends crops, estimates costs and simulates your farm." },
    { property: "og:title", content: "Help — RAITHU MITRA" }, { property: "og:description", content: "How the crop advice, budget, disease risk and Digital Twin work." },
    { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Help,
});

function Help() {
  const { lang } = useLang();
  const te = lang === "te";
  const faq = te ? [
    ["పంటలను ఎలా సూచిస్తారు?", "మొదట మీ కాలం, నేల, నీరు, జిల్లాకు సరిపోని పంటలను తొలగిస్తాము. తర్వాత మిగిలిన వాటిని నీటి అవసరం, బడ్జెట్, అంచనా లాభం ఆధారంగా ర్యాంక్ చేస్తాము. ప్రతి సూచనకు కారణాలు చూపిస్తాము."],
    ["డిజిటల్ ట్విన్ అంటే ఏమిటి?", "మీ పొలం యొక్క వర్చువల్ రూపం. నేలలో నీరు ఎలా కదులుతుందో రిచర్డ్స్ సమీకరణంతో లెక్కించి, పంట ఎదుగుదలను వారం వారం చూపిస్తుంది. మీరు వారపు ఎత్తు నమోదు చేస్తే ట్విన్ సరిదిద్దుకుంటుంది."],
    ["మందుల సలహా ఎక్కడి నుండి?", "ఆమోదిత జ్ఞాన భాండారం నుండి మాత్రమే. AI స్వయంగా మందులు సూచించదు. ఈ నమూనా డేటా నిపుణుల సమీక్షకు పెండింగ్‌లో ఉంది — మందు వాడే ముందు వ్యవసాయ అధికారిని సంప్రదించండి."],
    ["ధరలు నిజమైనవేనా?", "కాదు, ఇవి సాధారణ అంచనాలు. మీ ప్రాంతంలోని ధరలు మారవచ్చు."],
  ] : [
    ["How are crops recommended?", "First, crops that don't fit your season, soil, water or district are filtered out. The rest are ranked by water match, budget fit and estimated profit. Each suggestion lists the reasons behind it."],
    ["What is the Digital Twin?", "A virtual copy of your farm. It simulates how water moves through your soil with the Richards equation and shows expected crop growth week by week. When you log your crop's height, the twin corrects itself."],
    ["Where does treatment advice come from?", "Only from the approved knowledge base — the AI never makes up doses. This sample data is pending expert review; consult your agriculture officer before spraying."],
    ["Are the prices real?", "No, they are typical estimates. Local prices vary by place and date."],
  ];
  return (
    <Page title={te ? "సహాయం" : "Help"} subtitle={te ? "తరచుగా అడిగే ప్రశ్నలు" : "Frequently asked questions"}>
      <Card>
        <Accordion type="single" collapsible>
          {faq.map(([q, a]) => <AccordionItem key={q} value={q!}><AccordionTrigger className="text-left text-base">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </Card>
      <Card className="mt-4">
        <h2 className="font-semibold">{te ? "కిసాన్ కాల్ సెంటర్" : "Kisan Call Centre"}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{te ? "ఉచిత నంబర్: 1800-180-1551 (ఉదయం 6 – రాత్రి 10)" : "Toll-free: 1800-180-1551 (6 AM – 10 PM)"}</p>
      </Card>
    </Page>
  );
}
