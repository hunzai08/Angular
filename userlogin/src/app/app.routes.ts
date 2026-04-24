import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Contact } from './pages/contact/contact';
import { Logout } from './pages/logout/logout';
import { About } from './pages/about/about';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'about',component:About},
    {path:'dashboard',component:Dashboard},
    {path:'login',component:Login},
    {path:'logout',component:Logout},
    {path:'contact',component:Contact},
];
