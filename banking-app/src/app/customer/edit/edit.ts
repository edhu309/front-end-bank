import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Data } from '../../services/data';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-edit',
  standalone: false,
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class Edit {
  editdata: any;
   editForm!: FormGroup;
  isEditable = false;
  filteredUsers: any;
  
  

  constructor(private router: Router, private dataservice: Data, private fb: FormBuilder ) { }

  ngOnInit() {
    debugger
      this.editdata = this.dataservice.getEditUser() || history.state?.editUser || null;
    
    
     
    this.editForm = this.fb.group({
      name: [this.editdata.name],
      age: [this.editdata.age],
      dateofbirth: [this.editdata.dateofbirth],
      email: [this.editdata.email],
      phonenumber: [this.editdata.phonenumber],
    });
  }

   enableEdit() {
    this.isEditable = true; 
  }
  
acceptUser() {
  if (this.editdata) {
    // Take updated values from form
    const updatedUser = { ...this.editdata, ...this.editForm.value };
    // Send updated user to approved list
    this.dataservice.approveUser(updatedUser);
    // Reset edit state
    
    this.editForm.reset();
    this.editdata = null;
    this.isEditable = false;
    // Navigate back to verify list
    this.router.navigate(['/customer-layout']);
  }
}

rejectUser() {
  if (this.editdata) {
    this.dataservice.rejectUser(this.editdata);
    this.editForm.reset();
    this.editdata = null;
    this.isEditable = false;

    // navigate back to verify list after rejecting
    this.router.navigate(['/customer-layout']);
  }
}

}


