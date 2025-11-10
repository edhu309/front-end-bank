import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-sign',
  standalone: false,
  templateUrl: './sign.html',
  styleUrl: './sign.css'
})
export class Sign {
  constructor(private router: Router, private fb: FormBuilder, private location: Location) { }
  goBack(): void {
    this.location.back();
  }

  goForward(): void {
    this.location.forward();
  }

  userloginform!: FormGroup

  showPassword = false;
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  ngOnInit() {
    this.userloginform = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    })
  }
  submit() {
    if (this.userloginform.valid) {
      const { username, password } = this.userloginform.value;

      if (username === 'Edhu309' && password === '12345678') {
        Swal.fire({
          icon: 'success',
          title: 'Login Successful ✅',
          text: `Welcome, ${username}!`,
          background: '#021e39',          // Dark background
          color: '#f8f9fa',               // Light text
          iconColor: '#00b4d8',           // Custom icon color
          confirmButtonColor: '#00b4d8',  // Button background
          confirmButtonText: 'Continue',
          showConfirmButton: true,
          timer: 2000,
          customClass: {
            popup: 'animated fadeInDown', // optional animation (if using animate.css)
            title: 'swal-title',
            confirmButton: 'swal-confirm-btn'
          }
        })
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
