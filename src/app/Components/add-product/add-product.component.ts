import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { ListaProductsComponent } from '../lista-products/lista-products.component';
import { Product } from 'src/app/data/interfaces/products';
import { ProductsService } from 'src/app/data/services/products.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss'],
  standalone: true,
  imports: [FormsModule, IonInput, IonButton, CommonModule, ListaProductsComponent]
})
export class AddProductComponent implements OnInit {

  // Inputs del formulario
  id: number = 0;
  title: string = '';
  price: number = 0;
  description: string = '';
  category: string = '';
  image: string = '';
  rating = { rate: 0, count: 0 };

  // Productos quemados/iniciales
  private productosIniciales: Product[] = [
    {
      "id": 1,
      "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      "price": 109.95,
      "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
      "rating": { rate: 3.9, count: 120 }
    },
    {
      "id": 2,
      "title": "Mens Casual Premium Slim Fit T-Shirts",
      "price": 22.3,
      "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
      "rating": { rate: 4.1, count: 259 }
    },
    {
      "id": 3,
      "title": "Mens Cotton Jacket",
      "price": 55.99,
      "description": "Great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing.",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
      "rating": { rate: 4.7, count: 500 }
    }
  ];

  constructor(private productsService: ProductsService) { }

  ngOnInit() {
    // Cargar productos iniciales al servicio
    this.productosIniciales.forEach(producto => {
      this.productsService.agregarProducto(producto);
    });
  }
  
  /**
   * Método para agregar un nuevo producto
   * Input: Los valores de los inputs del formulario
   * Output: Producto agregado al servicio
   */
  agregarProducto(): void {
    // Validar que los campos requeridos estén completos
    if (!this.title.trim() || this.price <= 0) {
      alert('Por favor completa el título y el precio correctamente');
      return;
    }

    // Crear objeto producto con Input
    const nuevoProducto: Product = {
      id: this.id || 0, // El servicio generará uno nuevo si es 0
      title: this.title,
      price: this.price,
      description: this.description || '',
      category: this.category || 'general',
      image: this.image || '',
      rating: this.rating && this.rating.rate > 0 ? this.rating : { rate: 0, count: 0 }
    };

    // Pasar al servicio (Output)
    this.productsService.agregarProducto(nuevoProducto);

    // Limpiar el formulario
    this.limpiarFormulario();
  }

  /**
   * Limpiar todos los inputs del formulario
   */
  private limpiarFormulario(): void {
    this.id = 0;
    this.title = '';
    this.price = 0;
    this.description = '';
    this.category = '';
    this.image = '';
    this.rating = { rate: 0, count: 0 };
    console.log('Formulario limpiado');
  }
}