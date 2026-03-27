import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-lista-products',
  templateUrl: './lista-products.component.html',
  styleUrls: ['./lista-products.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class ListaProductsComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}
  Lista =[
    {
      id: 200,
      nombre: "hp",
      precio: 2000000
    },
    {
      id: 300,
      nombre: "lenovo",
      precio: 3000000
    },
    {
      id: 400,
      nombre: "dell",
      precio: 4000000
    },
    {
      id: 500,
      nombre: "asus",
      precio: 5000000
    },
    {
      id: 600,
      nombre: "acer",
      precio: 6000000
    },
    {
      id: 700,
      nombre: "macbook",
      precio: 7000000
    }
  ]
}
