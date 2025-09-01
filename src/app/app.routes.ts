import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RegisterfoundComponent } from './components/registerfound/registerfound.component';

export const routes: Routes = [
  {path:'home',component:HomeComponent},
  {path:'register',component:RegisterfoundComponent},
  {path: '',redirectTo:'home',pathMatch:'full' },
];
