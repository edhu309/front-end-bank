import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Data {
  private userdata: any[] = [];   
  private editUser: any;
  private approvedUser: any[] = [];
  private rejectedUser: any[] = [];

  // ----------------- Register / Pending -----------------
  setuser(data: any) {
    if (!data.id) {
      data.id = Date.now();   // 🔑 assign unique id
    }
    this.userdata.push(data);
  }

  getUser() {
    return this.userdata;       
  }

  // ----------------- Edit user -----------------
  setEditUser(user: any) {
    this.editUser = user;
  }

  getEditUser() {
    return this.editUser;
  }

  // ----------------- Approved ------------------
  setApprovedUser(user: any) {
    this.approvedUser.push(user);
    // remove from pending by id
    this.userdata = this.userdata.filter(u => u.id !== user.id);
    this.editUser = null;
  }

  getApprovedUser() {
    return this.approvedUser;
  }

  // ----------------- Rejected ------------------
  setrejectUser(user: any) {
    this.rejectedUser.push(user);
    // remove from pending by id
    this.userdata = this.userdata.filter(u => u.id !== user.id);
    this.editUser = null;
  }

  getRejectedUser() {
    return this.rejectedUser;
  }
}
