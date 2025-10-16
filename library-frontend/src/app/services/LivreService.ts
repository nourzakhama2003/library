import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { enviorment } from "../enviorment/enviornment";
import { ApiResponse } from "../models/ApiResponse";
import { Livre } from "../models/Livre";

@Injectable({
    providedIn:'root'
})
export class LivreService{
    URL=`${enviorment.API_URL}livres`;
    constructor(private http:HttpClient){}


    get(){
        return this.http.get<ApiResponse>(this.URL);
    }
    getOne(id:number){
        return this.http.get<ApiResponse>(`${this.URL}/${id}`);
    }
    save(livre:Livre){
        return this.http.post<ApiResponse>(this.URL,livre);

    }
    update(id:number,livre:Partial<Livre>){
        return this.http.put<ApiResponse>(`${this.URL}/${id}`,livre);
    }
    delete(id: number) {
        return this.http.delete<ApiResponse>(`${this.URL}/${id}`);
    }

}