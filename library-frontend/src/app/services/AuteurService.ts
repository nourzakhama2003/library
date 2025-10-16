import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { enviorment } from "../enviorment/enviornment";
import { ApiResponse } from "../models/ApiResponse";
import { Auteur } from "../models/Auteur";

@Injectable({
    providedIn: 'root'
})
export class AuteurService {
    URL = `${enviorment.API_URL}auteurs`;
    constructor(private http: HttpClient) { }


    get() {
        return this.http.get<ApiResponse>(this.URL);
    }
    getOne(id: number) {
        return this.http.get<ApiResponse>(`${this.URL}/${id}`);
    }
    save(auteur: Auteur) {
        return this.http.post<ApiResponse>(this.URL, auteur);

    }
    update(id: number, auteur: Partial<Auteur>) {
        return this.http.put<ApiResponse>(`${this.URL}/${id}`, auteur);
    }
    delete(id: number) {
        return this.http.delete<ApiResponse>(`${this.URL}/${id}`);
    }

}