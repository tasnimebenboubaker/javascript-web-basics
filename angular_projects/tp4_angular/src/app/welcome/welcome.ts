import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-welcome',
  imports: [CommonModule,FormsModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
   isLoggedIn = false;
   showError = false;
  username = '';

 toggleLogin() {
    if (!this.isLoggedIn) {
      if (this.username === 'tasnime') {
        this.isLoggedIn = true;
        this.showError = false;
      } else {
        this.showError = true;
      }
    } else {
      this.isLoggedIn = false;
      this.showError = false;
    }
  }

}

