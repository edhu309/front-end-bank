import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Data } from '../../services/data';

@Component({
  selector: 'app-approved',
  standalone: false,
  templateUrl: './approved.html',
  styleUrls: ['./approved.css']
})
export class Approved implements OnInit, OnDestroy {
  approvedUser: any[] = [];
  rejectedUser: any[] = [];
  view: 'approved' | 'rejected' = 'approved';
  sub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private data: Data
  ) {}

  ngOnInit() {
  this.loadLists();

    this.sub = this.route.queryParams.subscribe(params => {
      this.view = params['view'] === 'rejected' ? 'rejected' : 'approved';
      this.loadLists();
    });
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }

  loadLists() {
    this.approvedUser = this.data.getApprovedUser();
    this.rejectedUser = this.data.getRejectedUser();
  }

  showRejectedView() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { view: 'rejected' },
      queryParamsHandling: 'merge'
    });
  }

  showApprovedView() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { view: null },
      queryParamsHandling: 'merge'
    });
  }

  restoreUser(user: any) {
    this.data.restoreRejectedToPending(user);
    this.loadLists();
  }

  deleteRejected(user: any) {
    if (confirm('Delete permanently?')) {
      this.data.deleteRejectedUser(user);
      this.loadLists();
    }
  }
}
