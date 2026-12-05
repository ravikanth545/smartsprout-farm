import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { FarmDetails, Observation } from "@/lib/agri/engine";

export interface Farm { id: string; name: string; details: FarmDetails; crop_id: string | null; start_date: string | null; observations: Observation[]; done_weeks: number[]; created_at: string }

const toFarm = (r: Record<string, unknown>): Farm => ({
  id: r["id"] as string, name: r["name"] as string, details: r["details"] as FarmDetails, crop_id: (r["crop_id"] as string | null) ?? null,
  start_date: (r["start_date"] as string | null) ?? null, observations: (r["observations"] as Observation[]) ?? [],
  done_weeks: (r["done_weeks"] as number[]) ?? [], created_at: r["created_at"] as string,
});

export function useFarms(enabled = true) {
  return useQuery({
    queryKey: ["farms"], enabled,
    queryFn: async () => {
      const { data, error } = await supabase.from("farms").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map((r) => toFarm(r as Record<string, unknown>));
    },
  });
}
export function useFarm(id: string) {
  return useQuery({
    queryKey: ["farms", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("farms").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data ? toFarm(data as Record<string, unknown>) : null;
    },
  });
}
type Patch = Partial<Pick<Farm, "name" | "details" | "crop_id" | "start_date" | "observations" | "done_weeks">>;
export function useSaveFarm() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, patch }: { id?: string; patch: Patch }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const row = { ...patch, updated_at: new Date().toISOString() } as any;
      const q = id ? supabase.from("farms").update(row).eq("id", id).select().single() : supabase.from("farms").insert(row).select().single();
      const { data, error } = await q;
      if (error) throw error;
      return toFarm(data as Record<string, unknown>);
    },
    onSuccess: (f) => { qc.setQueryData(["farms", f.id], f); qc.invalidateQueries({ queryKey: ["farms"] }); },
  });
}
export function useDeleteFarm() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("farms").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["farms"] }),
  });
}
