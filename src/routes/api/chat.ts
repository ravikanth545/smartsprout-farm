import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { z } from "zod";

const Body = z.object({
  lang: z.enum(["te", "en"]),
  context: z.string().max(4000),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) })).min(1).max(30),
});

const SYSTEM = `You are "Mitra", the farming assistant inside RAITHU MITRA for farmers in Andhra Pradesh and Telangana.
Speak simply, like a friendly local agriculture extension worker. Keep answers short (under 150 words), use bullet points for steps.
Rules: label numbers as estimates. Never invent pesticide doses or treatments: for treatment, only repeat what the app's approved knowledge base in the context says, otherwise tell the farmer to consult the local agriculture officer (AEO) or Rythu Bharosa Kendra. Do not claim to be a government service.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = request.headers.get("authorization")?.replace(/^Bearer /i, "");
        if (!token) return new Response("Unauthorized", { status: 401 });
        const sb = createClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!);
        const { data: u } = await sb.auth.getUser(token);
        if (!u.user) return new Response("Unauthorized", { status: 401 });
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response("Bad request", { status: 400 });
        const { lang, context, messages } = parsed.data;
        try {
          const stream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: `${SYSTEM}\nReply in ${lang === "te" ? "Telugu (తెలుగు script)" : "English"}.\nFarmer context:\n${context || "No farm saved yet."}`,
            input: messages.map((m) => ({ role: m.role, content: m.content })),
          });
          const enc = new TextEncoder();
          const body = new ReadableStream<Uint8Array>({
            async start(ctrl) {
              try {
                for await (const ev of stream) {
                  if (ev.type === "response.output_text.delta") ctrl.enqueue(enc.encode(ev.delta));
                }
              } catch (e) {
                console.error("chat stream", e);
                ctrl.enqueue(enc.encode(lang === "te" ? "\n[సమాధానం అసంపూర్తిగా ఆగిపోయింది]" : "\n[Answer stopped early]"));
              }
              ctrl.close();
            },
          });
          return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
        } catch (e) {
          console.error("chat", e);
          const status = e instanceof GatewayError && e.httpStatus === 402 ? 402 : e instanceof GatewayError && e.httpStatus === 429 ? 429 : 503;
          return new Response("Assistant unavailable", { status });
        }
      },
    },
  },
});
