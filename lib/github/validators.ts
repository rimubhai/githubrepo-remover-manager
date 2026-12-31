import { z } from "zod";

export const REPO_FULL_NAME_REGEX = /^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/;
export const MAX_BATCH_SIZE = 50;

export const repoFullNameSchema = z
  .string()
  .min(3)
  .max(200)
  .refine(
    (val) => REPO_FULL_NAME_REGEX.test(val) && !val.includes(".."),
    "Invalid owner/repo identifier"
  );

export const repoListSchema = z
  .array(repoFullNameSchema)
  .min(1, "Provide at least one repository")
  .max(MAX_BATCH_SIZE, `Maximum ${MAX_BATCH_SIZE} repositories per batch`);

export const deleteRequestSchema = z.object({
  repos: repoListSchema,
});

export const visibilityRequestSchema = z.object({
  repos: repoListSchema,
  private: z.boolean(),
});

export const archiveRequestSchema = z.object({
  repos: repoListSchema,
  archived: z.boolean(),
});
