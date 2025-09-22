// deno-lint-ignore-file no-explicit-any
// Minimal placeholder Edge Function for receipt OCR prefill.
// Input: { publicUrl: string }
// Output: { amount?: number, date?: string, merchant?: string, categoryGuess?: string }

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

type Payload = {
  publicUrl?: string;
};

Deno.serve(async (req) => {
  try {
    const { publicUrl } = (await req.json()) as Payload;
    if (!publicUrl) {
      return new Response(JSON.stringify({ error: "publicUrl required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    // Placeholder: real OCR intentionally omitted in demo phase.
    // Return empty best-effort fields.
    const result: Record<string, any> = {
      amount: undefined,
      date: undefined,
      merchant: undefined,
      categoryGuess: undefined,
    };
    return new Response(JSON.stringify(result), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});

