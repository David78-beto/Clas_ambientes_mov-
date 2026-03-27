import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-info-usuario',
  templateUrl: './info-usuario.component.html',
  styleUrls: ['./info-usuario.component.scss'],
  standalone: true,
  imports: [FormsModule],
})
export class InfoUsuarioComponent  implements OnInit {
  // campos del usuario
  nombre: string = 'Edilson Mirllan';
  apellidos: string = 'Suarez GUtierrez';
  ciudad: string = 'Bogota';
  telefono: string = '3209876654';
  fotoPerfil: string = 'assets/icon/Imgae_profile.webp';

  constructor() { }

  ngOnInit() {}

}
