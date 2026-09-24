import { Component } from '@angular/core';

@Component({
  selector: 'app-operas-bas',
  standalone: false,
  templateUrl: './operas-bas.html',
})
export class OperasBas {
  num1: string = '';
  num2: string = '';
  operacion: string = 'suma'; //creamos la variable operacion para las condicionales
  resultado: number = 0;

  /*sumar(): void {
    this.resultado = parseInt(this.num1) + parseInt(this.num2);
  }
  restar(): void {
    this.resultado = parseInt(this.num1) - parseInt(this.num2);
  }
  multiplicar(): void {
    this.resultado = parseInt(this.num1) * parseInt(this.num2);
  }
  dividir(): void {
    this.resultado = parseInt(this.num1) / parseInt(this.num2);
  }
  ///coloco una nueva funcion
  calcular(): void {
    this.resultado = parseInt(this.num1) - parseInt(this.num2);
  }*/
  // Cambiamos el tipo a 'string | number' para poder formatear la salida en el HTML

  // Propiedades para vincular con [(ngModel)] en los checkboxes

  // creamos la funcion calcular y parseamos los dos numeros
  calcular(): void {
    const n1 = parseInt(this.num1) || 0;
    const n2 = parseInt(this.num2) || 0;

    // Dependiendo de la operación seleccionada, hacemos un cálculo diferente
    if (this.operacion === 'suma') {
      this.resultado = n1 + n2;
    } else if (this.operacion === 'resta') {
      this.resultado = n1 - n2;
    } else if (this.operacion === 'multi') {
      this.resultado = n1 * n2;
    } else if (this.operacion === 'div') {
      // Evitamos la división por cero
      this.resultado = n2 !== 0 ? n1 / n2 : 0;
    }
  }
}
