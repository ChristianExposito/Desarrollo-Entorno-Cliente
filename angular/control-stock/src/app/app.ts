import { Component, signal } from '@angular/core';

interface Producto {
  id: number;
  nombre: string;
  stock: number;
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('control-stock');
  titulo: string = 'Control de existencias';

  productos: Producto[] = [
    {id:1, nombre:'Teclado', stock:5},
    {id:2, nombre:'Raton', stock:3},
    {id:3, nombre:'Monitor', stock:0},
    {id:4, nombre:'Auriculares', stock:8},
  ];

  aumentarStock(producto : Producto): void{
  producto.stock++;
  }
  reducirStock(producto : Producto):void{
    if(producto.stock > 0){
       producto.stock--;
    }
 
  }


}
