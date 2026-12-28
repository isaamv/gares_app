export interface Kpis{
    total: number;
    total_precedent: number;
    variation: number;
}

export interface Evolution{
    annee: number;
    voyageurs: number;
}

export interface Top10{
    id: number;
    nom: string;
    voyageurs: number;
}

export interface Segments{
    libelle: string;
    voyageurs: number;
}

export interface Region{
    region: string;
    voyageurs: number;
}

export interface Idf{
    idf: number;
    voyageurs: number;
}

export interface Dashbord{
    annee: number;
    kpis: Kpis;
    evolution: Evolution[];
    top10: Top10[];
    segments: Segments[];
    regions: Region[];
    idf: Idf[];
}