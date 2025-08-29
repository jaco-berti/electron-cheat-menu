import { Routes } from '@angular/router';
import { InjectComponent } from './inject/inject.component';
import { HomeComponent } from './home/home.component';
import { routes as homeRoutes } from './home/home.routes';

export const routes: Routes = [
    {
        path: '',
        component: InjectComponent
    },
    {
        path: 'home',
        component: HomeComponent,
        children: homeRoutes
    }
];
