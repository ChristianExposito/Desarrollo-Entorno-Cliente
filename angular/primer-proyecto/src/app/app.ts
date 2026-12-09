import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('primer-proyecto');


  titulo: string = 'Contador';
  contador: number = 0;

  incrementar(): void {
    this.contador++;
  }

  decrementar(): void {
    this.contador--;
  }

  reiniciar(): void {
    this.contador = 0;
  }
modulos: string[] = [
  'Desarrollo web en entorno cliente',
  'Desarrollo web en entorno servidor',
  'Diseño de interfaces web'
];

}
