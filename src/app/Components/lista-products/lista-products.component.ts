import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular/standalone';
import { Product } from 'src/app/data/interfaces/products';
import { ProductsService } from 'src/app/data/services/products.service';

@Component({
  selector: 'app-lista-products',
  templateUrl: './lista-products.component.html',
  styleUrls: ['./lista-products.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent]
})
export class ListaProductsComponent implements OnInit {

  productos: Product[] = [];

  constructor(private productsService: ProductsService) { }

  ngOnInit() {
    // Suscribirse a los cambios de productos desde el servicio
    this.productsService.productos$.subscribe((productosActualizados) => {
      this.productos = productosActualizados;
      console.log('Productos actualizados:', this.productos);
    });
  }
}
