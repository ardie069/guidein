import z from "zod";

export const UserRoleSchema = z.enum(["admin", "customer", "guide", "partner"]);

export const UserStatusSchema = z.enum(["active", "suspended", "pending"]);

export const EmergencyContactSchema = z.object({
  name: z.string(),
  phone: z.string(),
  relationship: z.string(),
});

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: UserRoleSchema,
  status: UserStatusSchema,
  createdAt: z.string(),
  lastLoginAt: z.string().nullable(),
  emergencyContact: EmergencyContactSchema.nullable().optional(),
});

export type User = z.infer<typeof UserSchema>;
export type UserRole = z.infer<typeof UserRoleSchema>;
export type UserStatus = z.infer<typeof UserStatusSchema>;
