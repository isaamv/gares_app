import { ClassementLigne } from './classement_ligne.modele';

export interface Classement {
    total: number;
    page: number;
    limite: number;
    resultats: ClassementLigne[];
}