import { Pipe, PipeTransform } from '@angular/core';
import { iHeroes } from './heroes';

@Pipe({
  name: 'heroesFilter',
  standalone: false,
  pure: true,
})
export class HeroesFilterPipe implements PipeTransform {
  transform(heroes: iHeroes[], filterBy: string): iHeroes[] {
    if (!heroes) {
      return [];
    }
    const filtro = filterBy ? filterBy.toLowerCase().trim() : '';
    if (!filtro) {
      return heroes;
    }
    return heroes.filter((hero) =>
      String(hero.nombre).toLowerCase().includes(filtro)
    );
  }
}