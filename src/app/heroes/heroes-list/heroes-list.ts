import { Component } from '@angular/core';
import { iHeroes } from '../heroes'; //se transporta aca

@Component({
  selector: 'app-heroes-list', //enlace de dato bidireccional
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList {
  imageWidth: number = 40;
  imageMargin: number = 2;
  muestraImage: boolean = true;
  listFilter: string = '';

  showImage(): void {
    this.muestraImage = !this.muestraImage; //funcion que niega enlace de evento
  }

  heroes: iHeroes[] = [
    //coloco i y me da la opcion de la variable
    {
      imagen: 'https://dragonball-api.com/characters/goku_normal.webp',
      nombre: 'Goku',
      descripcion: 'Kamehameha',
      race: 'Saiyan',
      ki: 8500000,
    },
    {
      imagen: 'https://dragonball-api.com/characters/vegeta_normal.webp',
      nombre: 'Vegeta',
      descripcion: 'Garlik-Ho',
      race: 'Sayan',
      ki: 8400000,
    },
    {
      imagen: 'https://dragonball-api.com/characters/bulma.webp',
      nombre: 'Bulma',
      descripcion: 'Cientifica',
      race: 'Humano',
      ki: 100,
    },
    {
      imagen: 'https://dragonball-api.com/characters/Androide_18_Artwork.webp',
      nombre: 'Andriode 18',
      descripcion: 'Bola aurea',
      race: 'Androide',
      ki: 1800000,
    },
  ];
}

//temas enlace de eventos y evento de datos
