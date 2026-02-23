import { Routes } from '@angular/router';
import { Invoice } from './invoice/invoice/invoice';

export const routes: Routes = [
    
    {path:'invoice', component:Invoice ,title:"Purchase Invoice"},
    {path:'' ,redirectTo:'invoice', pathMatch: 'full'}
];
