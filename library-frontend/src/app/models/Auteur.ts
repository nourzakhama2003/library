import { Livre } from "./Livre"

export interface Auteur {
    id?: number,
    nom: string,
    prenom: string,
    auteurImage?: string
    livres?: Livre[]
}