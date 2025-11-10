import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { User } from './user/user';
import { Admin } from './admin/admin';
import { Common } from './common/common';
import { Sign } from './sign/sign';


const routes: Routes = [
  {path:'',component:Common},
  {path:'user',component:User},
  {path:'admin',component:Admin},
  {path:'sign',component:Sign},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
