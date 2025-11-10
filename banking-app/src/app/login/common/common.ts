import { Component } from '@angular/core';
import { Location } from '@angular/common';


@Component({
  selector: 'app-common',
  standalone: false,
  templateUrl: './common.html',
  styleUrl: './common.css'
})
export class Common {
   constructor(private location: Location) {}

  goBack(): void {
    this.location.back();
  }

  goForward(): void {
    this.location.forward();
  }
}
