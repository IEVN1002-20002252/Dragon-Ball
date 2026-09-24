import { Component } from '@angular/core';

@Component({
  selector: 'app-figuras',
  standalone: false,
  templateUrl: './figuras.html',
})
export class Figuras {
  // Coordenadas del Punto 1
  x1: string = '';
  y1: string = '';

  // Coordenadas del Punto 2
  x2: string = '';
  y2: string = '';

  operacion: string = 'distancia'; //creamos la variable operacion para las condicionales
  resultado: number = 0;

  // Se elimina la palabra 'function' y se nombra igual que en el (click) del HTML
  calcularDistancia(): void {
    // Los cálculos (const) van DENTRO del método
    const pX1 = parseInt(this.x1) || 0;
    const pY1 = parseInt(this.y1) || 0;
    const pX2 = parseInt(this.x2) || 0;
    const pY2 = parseInt(this.y2) || 0;

    const difX = pX2 - pX1;
    const difY = pY2 - pY1;

    this.resultado = Math.sqrt(difX ** 2 + difY ** 2);
  }
}
