import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoginRoutingModule } from './login-routing-module';
import { User } from './user/user';
import { Admin } from './admin/admin';
import { Common } from './common/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Sign } from './sign/sign';


@NgModule({
  declarations: [
    User,
    Admin,
    Common,
    Sign
  ],
  imports: [
    CommonModule,
    LoginRoutingModule,
    ReactiveFormsModule,
  ]
})
export class LoginModule { }
