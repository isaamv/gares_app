export interface Gare {
    id: number;
    nom: string;
    libelle_court: string;
    latitude: number;
    longitude: number;
    distance_paris_km: number;
    en_idf: boolean;
    commune: string;
    departement: string;
    region: string;
    segment: string;
}