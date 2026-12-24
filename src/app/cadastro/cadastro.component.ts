import { Component } from '@angular/core';
import{ MatCardModule } from '@angular/material/card';
import {FormsModule} from '@angular/forms';
import { MatFormFieldModule} from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import{MatIconModule}from '@angular/material/icon'
import { MatButtonModule}from '@angular/material/button'
import { Cliente } from'./cliente'
import {ClienteService} from '../cliente.service'
@Component({
  selector: 'app-cadastro',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
   
     ],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
constructor(private service: ClienteService){

}


cliente: Cliente = Cliente.newCliente();

Salvar(){

this.service.Salvar(this.cliente);

}

}
