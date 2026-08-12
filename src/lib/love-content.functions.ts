import { createServerFn } from "@tanstack/react-start";

/**
 * Cloud persistence for the anniversary page.
 * Everything edited in the Edit Studio is stored in the database so it
 * survives refreshes, new devices and redeploys.
 */

const ROW_ID = "main";

async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export const loadLoveContent = createServerFn({ method: "GET" }).handler(async () => {
  const supabaseAdmin = await getAdmin();
  const { data, error } = await supabaseAdmin
    .from("love_page")
    .select("content, floating_items")
    .eq("id", ROW_ID)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return {
    content: (data?.content ?? {}) as Record<string, unknown>,
    floatingItems: (data?.floating_items ?? null) as unknown[] | null,
  };
});

type SavePayload = {
  passcode: string;
  content?: Record<string, unknown>;
  floatingItems?: unknown[];
};

export const saveLoveContent = createServerFn({ method: "POST" })
  .inputValidator((data: SavePayload) => {
    if (!data || typeof data.passcode !== "string") {
      throw new Error("Passcode is required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    const supabaseAdmin = await getAdmin();

    const { data: row, error: readError } = await supabaseAdmin
      .from("love_page")
      .select("content, floating_items")
      .eq("id", ROW_ID)
      .maybeSingle();

    if (readError) throw new Error(readError.message);

    const current = (row?.content ?? {}) as Record<string, unknown>;
    const storedPasscode = String(current["passcode"] ?? "love123");

    if (data.passcode.trim().toLowerCase() !== storedPasscode.trim().toLowerCase()) {
      throw new Error("Incorrect passcode");
    }

    const nextContent = data.content ? { ...current, ...data.content } : current;
    const nextItems = data.floatingItems ?? row?.floating_items ?? [];

    const { error: writeError } = await supabaseAdmin.from("love_page").upsert({
      id: ROW_ID,
      content: nextContent,
      floating_items: nextItems,
      updated_at: new Date().toISOString(),
    });

    if (writeError) throw new Error(writeError.message);

    return { ok: true as const };
  });
