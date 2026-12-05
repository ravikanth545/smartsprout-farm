import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
export function Loading() {
  return <div className="flex min-h-[40vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>;
}
export function FarmMissing() {
  const { lang } = useLang();
  return <div className="mx-auto max-w-md px-4 py-16 text-center"><p className="text-lg font-semibold">{lang === "te" ? "ఈ పొలం కనిపించలేదు" : "This farm wasn't found"}</p><Link to="/farms" className="mt-4 inline-block text-primary underline">{lang === "te" ? "నా పొలాలు" : "My farms"}</Link></div>;
}
export function NeedCrop({ farmId }: { farmId: string }) {
  const { lang } = useLang();
  return <div className="mx-auto max-w-md px-4 py-16 text-center"><p className="text-lg font-semibold">{lang === "te" ? "ముందుగా ఒక పంటను ఎంచుకోండి" : "Choose a crop first"}</p><Link to="/farms/$farmId/crops" params={{ farmId }} className="mt-4 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">{lang === "te" ? "పంట సలహా" : "Crop advice"}</Link></div>;
}
