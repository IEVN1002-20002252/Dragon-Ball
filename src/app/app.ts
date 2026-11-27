import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  titulo: string = 'Angel Torres';

  private deferredPrompt: any = null;
  mostrarBotonInstalar: boolean = false;
  esIos: boolean = false;

  constructor() {
    const ua = window.navigator.userAgent.toLowerCase();
    const enStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;
    this.esIos = /iphone|ipad|ipod/.test(ua) && !enStandalone;
  }

  @HostListener('window:beforeinstallprompt', ['$event'])
  onBeforeInstallPrompt(event: Event) {
    event.preventDefault();
    this.deferredPrompt = event;
    this.mostrarBotonInstalar = true;
  }

  @HostListener('window:appinstalled')
  onAppInstalled() {
    this.deferredPrompt = null;
    this.mostrarBotonInstalar = false;
  }

  async instalarApp(): Promise<void> {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      this.mostrarBotonInstalar = false;
      return;
    }
    alert(
      'Para instalar la app: en Chrome o Edge abre el menú (⋮) > Guardar y compartir > Instalar aplicación.'
    );
  }

  duplicaNumero(num: number): number {
    return num * 2;
  }

  pelicula = {
    titulo: 'El padrino',
    anio: 1972,
    genero: 'Drama',
    fechaLanzamiento: new Date(),
    precio: 375,
  };
}