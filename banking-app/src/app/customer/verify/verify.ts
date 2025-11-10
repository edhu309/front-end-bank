import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Data } from '../../services/data';
import { FormControl } from '@angular/forms';


@Component({
  selector: 'app-verify',
  standalone: false,
  templateUrl: './verify.html',
  styleUrl: './verify.css'
})

export class Verify {
  user: any;
  index: any;
  isEdit: boolean = false;
  editdata: any[] = [];
     verifyUsers: any[] = [];
      filteredUsers: any[] = [];
  searchControl = new FormControl('');
  


  constructor(private router: Router, private dataservice: Data,) { }

  ngOnInit() {
    debugger
    this.user = this.dataservice.getUser();
    this.filteredUsers = [...this.user];
    console.log(this.user);
   
   this.searchControl.valueChanges.subscribe(searchText => {
    const text = searchText ? searchText.toLowerCase() : '';
    this.filteredUsers = this.user.filter((u : any) =>
      u.name.toLowerCase().includes(text) ||
      u.email.toLowerCase().includes(text) ||
      u.phonenumber.toLowerCase().includes(text)
    );
  });

  }

  goToEdit(user: any) {
    debugger
  this.router.navigate(['/customer-layout/edit']);

  this.dataservice.setEditUser(user);
 
}
}

  // decline(index: number) {
  //   this.user.splice(index, 1);
  // }
  // accept(user: any, index: number) {
  //   this.index = index;
  //   this.dataservice.setApprovedUser(user);
  //   this.user.splice(index, 1);
    // this.isEdit = true;
    // this.editdata = {...this.user};
  // }

