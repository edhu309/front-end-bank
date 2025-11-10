import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

  adminloginform!: FormGroup


  constructor(private router: Router, private fb: FormBuilder, private location: Location) { }

  goBack(): void {
    this.location.back();
  }

  goForward(): void {
    this.location.forward();
  }

  showPassword = false;
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  ngOnInit() {
    this.adminloginform = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    })
  }
  submit() {
    debugger
    if (this.adminloginform.valid) {
      const { username, password } = this.adminloginform.value;

      // ✅ Check login credentials (for demo purposes)
      if (username === 'Edhu309' && password === '12345678') {
        Swal.fire({
          icon: 'success',
          title: 'Login Successful ✅',
          text: `Welcome, ${username}!`,
          background: '#021e39',
          color: '#f8f9fa',
          iconColor: '#00b4d8',
          confirmButtonColor: '#00b4d8',
          confirmButtonText: 'Continue',
          timer: 1500,
          showConfirmButton: true,
           customClass: {
            popup: 'animated fadeInDown', // optional animation (if using animate.css)
            title: 'swal-title',
            confirmButton: 'swal-confirm-btn'
          }
        });

        // Redirect after short delay
        setTimeout(() => {
          this.router.navigate(['/customer-layout']);
        }, 1500);

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed ',
          text: 'Invalid username or password',
          background: '#000000ff',
          color: '#cf1111ff',
          iconColor: '#cf1111ff',
          confirmButtonColor: '#cf1111ff',
          confirmButtonText: 'Try Again',
        });
      }
    }
  }

}
