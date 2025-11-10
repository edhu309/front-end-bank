import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {

  
  isCollapsed: boolean = false
  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    
  }
toggleAndPrevent(event: MouseEvent) {
  event.preventDefault(); // prevents hash change
}

}
