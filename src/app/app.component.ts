import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import{MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar'
import {MatIcon} from  '@angular/material/icon'
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,MatIcon,MatButtonModule,MatToolbarModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'crud-angular-material';
}
