// Höchstlängen der Kundenfelder, gespiegelt aus skiserviceapi/app/schemas/kunde.py
// (SkiKundeBasis, max_length). Bei Änderungen im Backend hier mitziehen.
export const KUNDE_FELDLAENGEN = {
    Nachname: 100,
    Vorname: 100,
    Strasse: 250,
    Tel: 50,
    Handy: 50,
    Email: 50,
} as const;

// Terminalname: das Backend hat keine Grenze (Pfadteil von /event/connect/{terminal}),
// 100 Zeichen reichen für jeden sinnvollen Namen.
export const TERMINALNAME_LAENGE = 100;
