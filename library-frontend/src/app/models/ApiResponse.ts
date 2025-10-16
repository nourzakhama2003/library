import { Auteur } from "./Auteur";
import { Livre } from "./Livre";

export interface ApiResponse{
    status:number,
    message:string,
    auteur?:Auteur,
    auteurs?:Auteur[],
    livre?:Livre,
    livres?: Livre[],
    arguments?:{[key:string]:string},
    time:string

}