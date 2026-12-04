import {z} from "zod";
import {KUNDE_FELDLAENGEN as L} from "@/lib/feldlaengen";

const hoechstens = (n: number) => `Höchstens ${n} Zeichen`;
export const skiKundeSchema = z.object({
    ID: z.number(),
    Nachname: z.string(),
    Vorname: z.string(),
    Strasse: z.string(),
    Plz: z.number(),
    Ort: z.string(),
    Tel: z.string(),
    Handy: z.string(),
    Email: z.string(),
})

export type SkiKunde = z.infer<typeof skiKundeSchema>


export const erfasseKundeSchema = z
    .object({
        Nachname: z.string().trim().max(L.Nachname, hoechstens(L.Nachname)),
        Vorname: z.string().trim().max(L.Vorname, hoechstens(L.Vorname)),
        Strasse: z.string().trim().max(L.Strasse, hoechstens(L.Strasse)),
        Plz: z.string().trim(),
        Ort: z.string().trim(),
        Tel: z.string().trim().max(L.Tel, hoechstens(L.Tel)),
        Handy: z.string().trim().max(L.Handy, hoechstens(L.Handy)),
        Email: z
            .string()
            .trim()
            .max(L.Email, hoechstens(L.Email))
            .pipe(z.string().email("Ungültige E-Mail-Adresse").or(z.literal(""))),
    })
    .refine((data) => data.Vorname !== "" || data.Nachname !== "", {
        message: "Mindestens Vorname oder Nachname muss angegeben sein.",
        path: ["Vorname"],
    })
    .refine((data) => data.Tel !== "" || data.Handy !== "" || data.Email !== "", {
        message: "Mindestens Telefon, Handy oder E-Mail muss angegeben sein.",
        path: ["Tel"],
    });

export type ErfasseSkiKunde = z.infer<typeof erfasseKundeSchema>;