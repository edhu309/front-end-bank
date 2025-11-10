import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataStore {

  private VERIFY_KEY = 'verify_users';
  private APPROVED_KEY = 'approved_users';

  constructor() { }

  /** Store newly registered user (to verify list) */
  addVerifyUser(user: any) {
    const users = this.getVerifyUsers();
    users.push(user);
    localStorage.setItem(this.VERIFY_KEY, JSON.stringify(users));
  }

  /** Get all users waiting for verification */
  getVerifyUsers(): any[] {
    const data = localStorage.getItem(this.VERIFY_KEY);
    return data ? JSON.parse(data) : [];
  }

  /** Approve a user */
  approveUser(user: any) {
    const verified = this.getVerifyUsers().filter(u => u.email !== user.email);
    const approved = this.getApprovedUsers();
    approved.push(user);
    localStorage.setItem(this.APPROVED_KEY, JSON.stringify(approved));
    localStorage.setItem(this.VERIFY_KEY, JSON.stringify(verified));
  }

  /** Get all approved users */
  getApprovedUsers(): any[] {
    const data = localStorage.getItem(this.APPROVED_KEY);
    return data ? JSON.parse(data) : [];
  }

  /** Clear all (if ever needed for testing) */
  clearAll() {
    localStorage.removeItem(this.VERIFY_KEY);
    localStorage.removeItem(this.APPROVED_KEY);
  }
}
