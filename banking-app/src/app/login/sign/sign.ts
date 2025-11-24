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
  dataservice: any;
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
    if (this.userloginform.invalid) { /* show warning */ return; }
  const { username, password } = this.userloginform.value;

  // Find in approved list
  const approved = this.dataservice.getApprovedUser().find((u: { email: any; phonenumber: any; name: any; }) => u.email === username || u.phonenumber === username || u.name === username);
  if (approved) {
    // verify password if you stored it (note: in real app do not store plain passwords)
    if (approved.password === password) { /* allow sign in - swal success */ }
    else { /* invalid credentials */ }
    return;
  }

  // Check pending
  const pending = this.dataservice.getPendingUsers().find((u: { email: any; phonenumber: any; name: any; }) => u.email === username || u.phonenumber === username || u.name === username);
  if (pending) {
    // show waiting message
    Swal.fire({ icon: 'info', title: 'Waiting for approval', text: 'Your account is pending admin approval.' });
    return;
  }

  // Check rejected optionally
  const rejected = this.dataservice.getRejectedUser().find((u: { email: any; phonenumber: any; name: any; }) => u.email === username || u.phonenumber === username || u.name === username);
  if (rejected) {
    Swal.fire({ icon: 'error', title: 'Account rejected', text: 'Your registration was rejected. Contact support.' });
    return;
  }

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


