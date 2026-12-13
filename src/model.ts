export type Status = "gepland" | "bezig" | "afgerond";
export type Prioriteit = "laag" | "normaal" | "hoog";

export interface Activiteit {
 readonly id: number;
 titel: string;
 categorie: string;
 duur: number;
 prioriteit: Prioriteit;
 status: Status;
 notitie?: string;
}

export type NieuweActiviteit = Omit<Activiteit, "id">;
export type Wijziging = Partial<Omit<Activiteit, "id">>;

export const STATUSSEN: Status[] = ["gepland", "bezig", "afgerond"];
export const PRIORITEITEN: Prioriteit[] = ["laag", "normaal", "hoog"];
