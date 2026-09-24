import { Pipe, PipeTransform } from '@angular/core';
import { iHeroes } from './heroes';

@Pipe({
  name: 'heroesFilter',
  standalone: false,
})
export class HeroesFilterPipe implements PipeTransform {
  //clase que ya tiene angular
  transform(value: iHeroes[], args: string): iHeroes[] {
    let filter: string = args ? args.toLocaleLowerCase() : '';

    return filter
      ? value.filter((hero: iHeroes) => hero.nombre.toLocaleLowerCase().indexOf(filter) !== -1)
      : value;
  }
}

/*import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'heroesFilter',
  standalone: false,
})
export class HeroesFilterPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
*/
