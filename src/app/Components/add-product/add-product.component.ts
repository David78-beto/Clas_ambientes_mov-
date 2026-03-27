import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { ListaProductsComponent } from '../lista-products/lista-products.component';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss'],
  standalone: true,
  imports: [FormsModule, IonInput, IonButton, CommonModule, ListaProductsComponent]
})
export class AddProductComponent  implements OnInit {

  id: number = 1;
  title: string = "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops";
  price: number = 109.95;
  description: string = "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday";
  category: string = "men's clothing";
  image: string = "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png";
  rating = { rate: 3.9, count: 120 };

  constructor() { }

  ngOnInit() {}
  
  agregarProducto() {
    const nuevoProducto = {
      id: this.id,
      title: this.title,
      price: this.price,
      description: this.description,
      category: this.category,
      image: this.image,
      rating: this.rating
    };
    console.log('Producto agregado:', nuevoProducto);
  }
    }
