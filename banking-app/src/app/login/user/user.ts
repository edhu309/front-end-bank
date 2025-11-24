import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Data } from '../../services/data';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';



@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  registerform!: FormGroup;



  constructor(
    private router: Router,
    private dataservice: Data,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private location: Location,
  ) { }

  goBack(): void {
    this.location.back();
  }

  goForward(): void {
    this.location.forward();
  }
  onPhoneInput(event: any) {
    let input = event.target.value;
    // Keep only digits
    input = input.replace(/[^0-9]/g, '');
    // Limit to 10 digits max
    if (input.length > 10) {
      input = input.substring(0, 10);
    }
    event.target.value = input;
    this.registerform.get('phonenumber')?.setValue(input, { emitEvent: false });
  }


  ngOnInit() {
    this.registerform = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(18), Validators.max(65)]],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phonenumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmpassword: ['', Validators.required],
      dateofbirth: ['', Validators.required],
    });


  }
  submit() {
    if (this.registerform.valid) {
      if (this.registerform.value.password === this.registerform.value.confirmpassword) {
        const user = this.registerform.value;
        // where you handle successful registration:
        this.dataservice.addPendingUser(user); // ← instead of this.dataservice.setuser(...) or pushing locally
        this.toastr.success('User registered successfully!', 'Success 🎉');


        this.registerform.reset();
        Object.keys(this.registerform.controls).forEach(key => {
          this.registerform.get(key)?.setErrors(null);
          this.registerform.get(key)?.markAsPristine();
          this.registerform.get(key)?.markAsUntouched();
        });

        console.log(user);
      } else {
        this.toastr.error('Passwords do not match!', 'Error ⚠️');

      }
    } else {
      this.toastr.error('Please fill all required fields correctly.', 'Error ⚠️');
      this.registerform.markAllAsTouched();
    }

  }
  showPassword = false;
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  showConfirmPassword = false;
  toggleconfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

}

function onPhoneInput(event: Event | undefined, any: any) {
  throw new Error('Function not implemented.');
}

