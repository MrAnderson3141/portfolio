import { Routes } from '@angular/router';
import { ForgetmenotComponent } from './pages/forgetmenot/forgetmenot.component';
import { MainComponent } from './main/main.component';
import { TurtleFamilyComponent } from './pages/turtlefamily/turtlefamily.component';
import { GeneraterreComponent } from './pages/generaterre/generaterre.component';
import { SonicComponent } from './pages/sonic/sonic.component';

export const routes: Routes = [ {
    path: '',
    component:MainComponent,
},
{
    path: 'ForgetMeNot',
    component: ForgetmenotComponent,
},
{
    path: 'TurtleFamily',
    component: TurtleFamilyComponent,
},
{
    path: 'GeneraTerre',
    component: GeneraterreComponent,
},
{
    path: 'Sonic',
    component: SonicComponent,
},];
