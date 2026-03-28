import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../interfaces/products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private productosSubject = new BehaviorSubject<Product[]>([]);

  productos$: Observable<Product[]> = this.productosSubject.asObservable();

  constructor() { }

  obtenerProductos(): Product[] {
    return this.productosSubject.value;
  }

  agregarProducto(producto: Product): void {
    // Si no tiene ID, generar uno nuevo
    if (!producto.id || producto.id === 0) {
      producto.id = this.generarNuevoId();
    }

    // Validar que el producto tenga datos requeridos
    if (!producto.title || !producto.price) {
      console.error('El producto debe tener título y precio');
      return;
    }

    const productosActuales = this.productosSubject.value;
    const nuevoArray = [...productosActuales, producto];
    this.productosSubject.next(nuevoArray);
    console.log('Producto agregado exitosamente:', producto);
  }

  private generarNuevoId(): number {
    const productosActuales = this.productosSubject.value;
    if (productosActuales.length === 0) return 1;
    return Math.max(...productosActuales.map(p => p.id)) + 1;
  }
}
