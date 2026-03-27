import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-info-pago',
  templateUrl: './info-pago.component.html',
  styleUrls: ['./info-pago.component.scss'],
  standalone: true,
  imports: [FormsModule]
})
export class InfoPagoComponent  implements OnInit {


  modo_de_pago: string = 'Nequi';
  nombre_titular: string = 'Edilson Mirllan';
  fecha: string = '06/03/2023';
  Ciudad: string = 'Bogota';
  valor_a_pagar: number = 20000;

  constructor() { }
  ngOnInit() {}

}
