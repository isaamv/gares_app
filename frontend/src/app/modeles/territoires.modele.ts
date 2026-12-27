export interface Departement {
    code: string;
    nom: string;
}

export interface Region {
    id: number;
    nom: string;
    departements: Departement[];
}

export interface Segment {
    drg: string;
    code: string;
    libelle: string;
}

export interface Territoires {
    regions: Region[];
    segments: Segment[];
}