import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Verify } from './verify/verify';
import { Layout } from '../shared/layout/layout';
import { Transaction } from './transaction/transaction';
import { Approved } from './approved/approved';
import { Edit } from './edit/edit';
import { Rejected } from './rejected/rejected';

const routes: Routes = [
 {path:'',component:Verify},
  {path:'approved',component:Approved},
    {path:'transaction',component:Transaction},
    {path:'edit',component:Edit},
    {path:'rejected',component:Rejected},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
