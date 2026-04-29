import { Component, computed, signal, OnInit } from '@angular/core';
import { Producto } from '../../models/producto.model';
import { ProductosService } from '../../services/productos.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class Catalogo implements OnInit {
  products = signal<Producto[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.inStock).length);

  constructor(
    private productsService: ProductosService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.productsService.getProductos().subscribe({
      next: (data: Producto[]) => {
        this.products.set(data);
        console.log('Productos recibidos:', data);
      },
      error: (err: any) => console.error('Error al obtener productos:', err),
    });
  }

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }
}
