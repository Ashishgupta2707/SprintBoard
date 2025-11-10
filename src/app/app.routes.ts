import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './home/home';
import { Login } from './login/login';

export const routes: Routes = [ 
    { path: '', component: Home }, 
    { path: 'login', component: Login }, 
    { path: 'dashboard', component: Dashboard },  
  ];
