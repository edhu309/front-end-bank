import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private location: Location) {}

  goBack(): void {
    this.location.back();
  }

  goForward(): void {
    this.location.forward();
  }

}
