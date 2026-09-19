import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
//nueva referencia
import { FormsModule } from '@angular/forms'; //formulario de template
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeroesList } from './heroes/heroes-list/heroes-list';

@NgModule({
  declarations: [App, HeroesList],
  imports: [BrowserModule, AppRoutingModule, FormsModule], //colocar siempre
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}

//aqui registramos los componentes adicionales
