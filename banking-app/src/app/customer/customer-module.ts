import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerRoutingModule } from './customer-routing-module';
import { FormsModule, ReactiveFormsModule, } from '@angular/forms';
import { Transaction } from './transaction/transaction';
import { Edit } from './edit/edit';
import { Verify } from './verify/verify';
import { Approved } from './approved/approved';



@NgModule({
  declarations: [
    Verify,
    Approved,
    Transaction,
    Edit,
    
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class CustomerModule { }
