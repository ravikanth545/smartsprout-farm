import { useFarm } from "@/hooks/use-farms";
import { cropById } from "@/lib/agri/data";
export function useFarmPage(farmId: string) {
  const q = useFarm(farmId);
  const farm = q.data ?? null;
  return { ...q, farm, crop: cropById(farm?.crop_id) ?? null };
}
