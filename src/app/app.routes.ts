import { Routes } from '@angular/router';
import { ParentComponent } from './parent/parent';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';

export const routes: Routes = [
    {path: 'parent', component: ParentComponent},
    {path: 'navbar', component: Navbar},
    { path: 'footer', component: Footer },
    { path: '', redirectTo: 'parent', pathMatch: 'full' },
    { path: '**', redirectTo: 'parent' }
];
