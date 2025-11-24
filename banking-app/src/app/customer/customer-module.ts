import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerRoutingModule } from './customer-routing-module';
import { FormsModule, ReactiveFormsModule, } from '@angular/forms';
import { Transaction } from './transaction/transaction';
import { Edit } from './edit/edit';
import { Verify } from './verify/verify';
import { Approved } from './approved/approved';
import { Rejected } from './rejected/rejected';




@NgModule({
  declarations: [
    Verify,
    Approved,
    Transaction,
    Edit,
    Rejected  
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class CustomerModule { }
