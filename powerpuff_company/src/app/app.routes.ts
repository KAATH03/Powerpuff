import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Emplist } from './emplist/emplist';
import { About } from './about/about';
import { Product } from './product/product';
import { Pagenotfound } from './pagenotfound/pagenotfound';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'employees', component: Emplist },
  { path: 'about', component: About },
  { path: 'products', component: Product },
  { path: '**', component: Pagenotfound },
];
