import z from "zod";

export const GuideRoleSchema = z.enum(["guide", "porter"]);

export const GuideStatusSchema = z.enum(["active", "inactive", "suspended"]);

export const LicenseSchema = z.object({
  authority: z.string(),
  licenseNumber: z.string().optional(),
  validFrom: z.string(),
  validUntil: z.string(),
});

export const SuspensionSchema = z.object({
  reason: z.string(),
  suspendedAt: z.string(),
  suspendedBy: z.string(),
});

export const GuideSchema = z.object({
  id: z.string(),
  personName: z.string(),
  roles: z.array(GuideRoleSchema).min(1),
  status: GuideStatusSchema,
  license: LicenseSchema.nullable(),
  suspension: SuspensionSchema.nullable(),
});

export type Guide = z.infer<typeof GuideSchema>;
export type GuideStatus = z.infer<typeof GuideStatusSchema>;
