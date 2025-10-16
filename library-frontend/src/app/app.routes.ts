import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { BlankLayoutComponent } from './layouts/blank-layout/blank-layout.component';
import { AceuilleComponent } from './pages/aceuille/aceuille.component';
import { LivrePageComponent } from './pages/livre-page/livre-page.component';
import { AuteurPageComponent } from './pages/auteur-page/auteur-page.component';

export const routes: Routes = [
    {
        path:"",
        component:MainLayoutComponent,
        children:[
            {path:"" ,component:AceuilleComponent},
            {path:"livre" ,component:LivrePageComponent},
            {path:"auteur",component:AuteurPageComponent}
        ]
    },
     {
        path: "auth",
        component: BlankLayoutComponent
    }
];
