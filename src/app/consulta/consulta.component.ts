import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';

@Component({
  selector: 'app-consulta',
  imports: [MatInputModule,
    MatCardModule,
    MatIconModule,
    FormsModule,
    MatButtonModule,
    CommonModule,
    MatTableModule],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.scss'
})
export class ConsultaComponent  implements OnInit{
  listaClientes: Cliente[] = [];
  nomeBusca: string = '';
  colunasTable: string [] = ["id","nome","cpf","dataNascimento","email"]
constructor(private service:ClienteService){

  }
  

  
  ngOnInit(){
    
this.listaClientes = this.service.pesquisarCliente('');
}

pesquisar(){
 this.listaClientes =  this.service.pesquisarCliente(this.nomeBusca);
}

}