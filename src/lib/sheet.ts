import { useEffect, useState } from "react";

/**
 * Datos que el equipo de ventas edita en Google Sheets
 * ("AMB Web — Próximos grupos y precios" en el Drive de AMB).
 * La hoja debe estar compartida como "Cualquier persona con el enlace: Lector".
 * Si no se puede leer, la página usa los valores de respaldo del código.
 */
export const SHEET_ID = "1LYLpROYzNdGNHf7lUBrbxEsR64LDcP1pvksTIXQ9sWw";

export type SheetRow = Record<string, string>;

const cache = new Map<string, Promise<SheetRow[]>>();

/** Parser CSV mínimo (soporta comillas y comas dentro de comillas). */
function parseCsv(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (inQuotes) {
            if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
            else if (c === '"') inQuotes = false;
            else field += c;
        } else if (c === '"') inQuotes = true;
        else if (c === ",") { row.push(field); field = ""; }
        else if (c === "\n" || c === "\r") {
            if (c === "\r" && text[i + 1] === "\n") i++;
            row.push(field); rows.push(row); row = []; field = "";
        } else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows;
}

function fetchTab(tab: string): Promise<SheetRow[]> {
    if (!cache.has(tab)) {
        const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`;
        const promise = fetch(url)
            .then((r) => {
                if (!r.ok) throw new Error(`Sheet ${tab}: ${r.status}`);
                return r.text();
            })
            .then((text) => {
                const [header, ...rows] = parseCsv(text.trim());
                if (!header) return [];
                const keys = header.map((h) => h.trim());
                return rows
                    .filter((r) => r.some((v) => v.trim()))
                    .map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
            });
        cache.set(tab, promise);
        promise.catch(() => cache.delete(tab));
    }
    return cache.get(tab)!;
}

export const isYes = (v: string | undefined) => /^s[ií]$/i.test((v ?? "").trim());

/** Lee una pestaña; mientras carga o si falla, devuelve `fallback`. */
export function useSheetTab<T>(tab: string, map: (rows: SheetRow[]) => T, fallback: T): { data: T; fromSheet: boolean } {
    const [state, setState] = useState<{ data: T; fromSheet: boolean }>({ data: fallback, fromSheet: false });
    useEffect(() => {
        let alive = true;
        fetchTab(tab)
            .then((rows) => {
                const data = map(rows);
                if (alive) setState({ data, fromSheet: true });
            })
            .catch(() => { /* se queda con el respaldo */ });
        return () => { alive = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tab]);
    return state;
}
