import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { iHeroes } from '../heroes';

interface ApiCharacter {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  deletedAt: string | null;
}

interface ApiResponse {
  items?: ApiCharacter[];
}

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  muestraImage: boolean = true;
  listFilter: string = '';
  cargando: boolean = true;
  selectedHeroId: number | null = null;

  heroes: iHeroes[] = [];

  ngOnInit(): void {
    this.obtenerHeroes();
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }

  toggleDescripcion(id: number): void {
    this.selectedHeroId = this.selectedHeroId === id ? null : id;
  }

  obtenerHeroes(): void {
    this.cargando = true;
    this.http
      .get<ApiResponse | ApiCharacter[]>('https://dragonball-api.com/api/characters?limit=100')
      .subscribe({
        next: (respuesta) => {
          const lista = Array.isArray(respuesta) ? respuesta : respuesta?.items ?? [];
          this.heroes = lista.map((personaje) => ({
            id: personaje.id,
            imagen: personaje.image,
            nombre: personaje.name,
            descripcion: personaje.description || 'Sin descripción',
            race: personaje.race,
            ki: Number(String(personaje.ki).replace(/\./g, '')) || 0,
            maxKi: personaje.maxKi,
            gender: personaje.gender,
            affiliation: personaje.affiliation,
          }));
          this.cargando = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error al cargar los personajes:', err);
          this.cargando = false;
          this.cdr.detectChanges();
        },
      });
  }
}