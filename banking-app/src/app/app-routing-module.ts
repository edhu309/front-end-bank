import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Layout } from './shared/layout/layout';

const routes: Routes = [
  {path:'',component:Home},
   {path:'',redirectTo:'Home',pathMatch:'full'},
   { path: 'home', component: Home },
 { path: 'login', loadChildren: () => import('./login/login-module').then(m => m.LoginModule) },

 { path:'',component:Layout,
  children: [
     { path: 'customer-layout', loadChildren: () => import('./customer/customer-module').then(m => m.CustomerModule) },
]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
