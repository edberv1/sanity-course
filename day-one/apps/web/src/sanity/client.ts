import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "mlm7s32v",
  dataset: "production",
  apiVersion: "2025-07-09",
  useCdn: false,
});