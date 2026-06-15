import { z } from "zod";

export const credentialsSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email address")),
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .max(100, "That password is too long"),
});

export type Credentials = z.infer<typeof credentialsSchema>;

// Shared result types. Kept out of the "use server" files, which should only
// export async functions.
export type AuthResult = { error: string } | undefined;
export type SaveResult = { ok: true } | { ok: false; error: string };
