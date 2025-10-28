import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  imports: [CommonModule,MatIcon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {

   currentYear = new Date().getFullYear();           

}
