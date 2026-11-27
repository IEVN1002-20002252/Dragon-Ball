import { Component } from '@angular/core';

@Component({
  selector: 'app-figuras',
  standalone: false,
  templateUrl: './figuras.html',
})
export class Figuras {
  num1: string = '';
  num2: string = '';
  operacion: string = 'triangulo';
  resultado: number = 0;

  calcularArea(): void {
    const n1 = parseFloat(this.num1) || 0;
    const n2 = parseFloat(this.num2) || 0;

    if (this.operacion === 'triangulo') {
      this.resultado = (n1 * n2) / 2;
    } else if (this.operacion === 'cuadrado') {
      this.resultado = n1 * n2;
    } else if (this.operacion === 'circulo') {
      this.resultado = 3.1416 * (n1 * n1);
    } else if (this.operacion === 'pentagono') {
      this.resultado = (n1 * n2) / 2;
    }
  }
}
