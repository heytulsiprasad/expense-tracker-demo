import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (_req) => {
  // Placeholder function: compute insights and rollover to be implemented later.
  return new Response(
    JSON.stringify({ ok: true, message: "Monthly rollover stub executed" }),
    { headers: { "Content-Type": "application/json" } }
  );
});

