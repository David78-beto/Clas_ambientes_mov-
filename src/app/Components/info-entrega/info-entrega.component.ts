import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-info-entrega',
  templateUrl: './info-entrega.component.html',
  styleUrls: ['./info-entrega.component.scss'],
  standalone: true,
  imports: [FormsModule, IonInput, IonButton]
})
export class InfoEntregaComponent  implements OnInit {
  nombre_completo: string = 'Edilson Mirllan Suarez Gutiérrez';  
  direccion: string = 'Calle 123 #45-67, Bogotá';
  ciudad: string = 'Bogotá'
  hora_entrega: string = '10:00 AM'
  bloqueado: boolean = false;
  constructor() { }

  ngOnInit() {}

  bloquear() {
    this.bloqueado = !this.bloqueado;
  }

}
