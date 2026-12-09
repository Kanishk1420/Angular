import { Routes } from '@angular/router';

export const routes: Routes = [
    // { path: 'admin', component: Admin }, // Normal Routing
    { path: 'admin', loadComponent:()=> import('./lazy-loading/admin/admin').then((c)=> c.Admin)}
];
