// src/app/services/data.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Data { 
  
  private PENDING_KEY = 'bank_pending_users';
  private APPROVED_KEY = 'bank_approved_users';
  private REJECTED_KEY = 'bank_rejected_users';
  private EDIT_KEY = 'edit_user';

  private pending: any[] = [];
  private approved: any[] = [];
  private rejected: any[] = [];
  editUser: any;
 
  

  constructor() {
    this.loadAll();
  }

  private savePending() { localStorage.setItem(this.PENDING_KEY, JSON.stringify(this.pending)); }
  private saveApproved() { localStorage.setItem(this.APPROVED_KEY, JSON.stringify(this.approved)); }
  private saveRejected() { localStorage.setItem(this.REJECTED_KEY, JSON.stringify(this.rejected)); }

  private loadAll() {
    this.pending = JSON.parse(localStorage.getItem(this.PENDING_KEY) || '[]');
    this.approved = JSON.parse(localStorage.getItem(this.APPROVED_KEY) || '[]');
    this.rejected = JSON.parse(localStorage.getItem(this.REJECTED_KEY) || '[]');
  }

  // ----- Pending -----
  addPendingUser(user: any) {
    if (!user.id) user.id = Date.now();
    this.pending.push(user);
    this.savePending();
  }
  getPendingUsers(): any[] { return [...this.pending]; }
  removePendingById(id: any) {
    this.pending = this.pending.filter(u => u.id !== id);
    this.savePending();
  }

  // setEditUser: keep in-memory and persist
setEditUser(user: any) {
  this.editUser = user;
  try {
    localStorage.setItem(this.EDIT_KEY, JSON.stringify(user));
  } catch (e) {
    console.warn('Could not persist edit user', e);
  }
}

// getEditUser: read memory first, fallback to localStorage
getEditUser(): any | null {
  if (this.editUser) return this.editUser;
  try {
    const raw = localStorage.getItem(this.EDIT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('Could not read edit user from storage', e);
    return null;
  }
}

// clearEditUser: remove when done (after accept/reject or cancel)
clearEditUser() {
  this.editUser = null;
  try { localStorage.removeItem(this.EDIT_KEY); } catch (e) {}
}

  // ----- Approve -----
  approveUser(user: any) {
    const u = { ...user };
    if (!u.ifsc) u.ifsc = this.generateIFSC();
    if (!u.accountNumber) u.accountNumber = this.generateAccountNumber();
    this.approved.push(u);
    this.saveApproved();
    this.removePendingById(u.id);
    // also remove from rejected if present
    this.rejected = this.rejected.filter(r => r.id !== u.id);
    this.saveRejected();
  }
  getApprovedUser(): any[] { return [...this.approved]; }

  // ----- Reject -----
  rejectUser(user: any) {
    const u = { ...user, rejectedAt: new Date().toISOString() };
    if (!u.id) u.id = Date.now();
    this.rejected.push(u);
    this.saveRejected();
    this.removePendingById(u.id);
  }
  getRejectedUser(): any[] { return [...this.rejected]; }

  // ----- Rejected helpers -----
  restoreRejectedToPending(user: any) {
    this.rejected = this.rejected.filter(u => u.id !== user.id);
    this.saveRejected();
    const copy = { ...user };
    delete copy.rejectedAt;
    this.pending.push(copy);
    this.savePending();
  }
  deleteRejectedUser(user: any) {
    this.rejected = this.rejected.filter(u => u.id !== user.id);
    this.saveRejected();
  }

  // ----- utils -----
  private generateIFSC() {
    const rand = Math.floor(Math.random() * 9000) + 1000;
    return `ESYID000${rand}`;
  }
  private generateAccountNumber() {
    return Math.floor(100000000000 + Math.random() * 899999999999).toString();
  }
}
