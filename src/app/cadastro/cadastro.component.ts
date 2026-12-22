import { Component } from '@angular/core';
import{ MatCardModule } from '@angular/material/card';
import {FormsModule} from '@angular/forms';
import { MatFormFieldModule} from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
@Component({
  selector: 'app-cadastro',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatCardModule,
     ],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {

}
