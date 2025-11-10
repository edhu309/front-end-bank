import { Component } from '@angular/core';
import { Data } from '../../services/data';
import { Router } from '@angular/router';


@Component({
  selector: 'app-approved',
  standalone: false,
  templateUrl: './approved.html',
  styleUrl: './approved.css'
})
export class Approved {
  approvedUser: any;
constructor(private router:Router, private dataservice: Data){}

 ngOnInit() {
  this.approvedUser = this.dataservice.getApprovedUser();
}

}
