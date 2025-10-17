import * as z from "zod";

export const signInSchema = z.object({
    identifer: z
    .string()
    .min(1, {message:"Email is required"})
    .email({message:"Please enter a valid email"}),
    password: z
     .string()
     .min(1, {message:"Password is required"})
     .min(8, {message:"Password should be minimum 8 characers"})
}) 