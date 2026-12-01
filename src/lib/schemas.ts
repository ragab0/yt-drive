import { z } from "zod";

/** APIs backed by queues often send `null` for empty fields; treat it like "missing". */
export const opt = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((v) => v ?? undefined);
