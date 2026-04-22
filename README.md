# Angular
ng g c pages/home
ng g c pages/about
ng g c pages/services
ng g c pages/contact
ng g c pages/blog

src/app/app.routes.ts

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BlogComponent } from './pages/blog/blog.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'blog', component: BlogComponent },
];

src/app/app.component.html

<nav>
  <a routerLink="">Home</a> |
  <a routerLink="about">About</a> |
  <a routerLink="services">Services</a> |
  <a routerLink="blog">Blog</a> |
  <a routerLink="contact">Contact</a>
</nav>

<hr>

<router-outlet></router-outlet>

app.component.ts:

imports: [RouterOutlet, RouterLink]

https://github.com/hunzai08/angular