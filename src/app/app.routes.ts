import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { CrudComponent } from '../crud/crud.component';

export const routes: Routes = [
    {
        path: 'home',
        component: CrudComponent
    }
];
