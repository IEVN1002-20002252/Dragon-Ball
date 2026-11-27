import { Component } from '@angular/core';

@Component({
  selector: 'app-distancia',
  standalone: false,
  templateUrl: './distancia.html',
})
export class Distancia {
  x1: string = '';
  y1: string = '';
  x2: string = '';
  y2: string = '';
  resultado: number = 0;

  calcularDistancia(): void {
    const pX1 = parseFloat(this.x1) || 0;
    const pY1 = parseFloat(this.y1) || 0;
    const pX2 = parseFloat(this.x2) || 0;
    const pY2 = parseFloat(this.y2) || 0;

    const difX = pX2 - pX1;
    const difY = pY2 - pY1;

    this.resultado = Math.sqrt(difX ** 2 + difY ** 2); //usamos sqr para hacer raiz cuadrada
  }
}
