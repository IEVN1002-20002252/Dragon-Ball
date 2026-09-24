import { Component } from '@angular/core';

@Component({
  selector: 'app-distancia',
  standalone: false,
  templateUrl: './distancia.html',
})
export class Distancia {
  num1: string = '';
  num2: string = '';
  operacion: string = 'triangulo'; //creamos la variable operacion para las condicionales
  resultado: number = 0;

  calcularDistancia(): void {
    const n1 = parseInt(this.num1) || 0;
    const n2 = parseInt(this.num2) || 0;

    // Dependiendo de la operación seleccionada, hacemos un cculo diferente
    if (this.operacion === 'triangulo') {
      this.resultado = (n1 * n2) / 2;
    } else if (this.operacion === 'rectangulo') {
      this.resultado = n1 * n2;
    } else if (this.operacion === 'circulo') {
      this.resultado = 3.1416 * n1 ** 2;
    } else if (this.operacion === 'pentagono') {
      this.resultado = (n2 * n2) / 2;
    }
  }
}
