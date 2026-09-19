import { Component } from '@angular/core';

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

  heroes: any[] = [
    {
      imagen: 'https://dragonball-api.com/characters/goku_normal.webp',
      nombre: 'Goku',
      descripcion: 'Kamehameha',
      race: 'Saiyan',
      ki: 6000000,
    },
    {
      imagen: 'https://dragonball-api.com/characters/vegeta_normal.webp',
      nombre: 'Vegeta',
      descripcion: 'Garlik-Ho',
      race: 'Androide',
      ki: 280000000,
    },
    {
      imagen: 'https://dragonball-api.com/characters/bulma.webp',
      nombre: 'Bulma',
      descripcion: 'Cientifica',
      race: 'Humano',
      ki: 0,
    },
    {
      imagen: 'https://dragonball-api.com/characters/Androide_18_Artwork.webp',
      nombre: 'Numero 18',
      descripcion: 'Bola aurea',
      race: 'Androide',
      ki: 280000000,
    },
  ];
}
