import { Component, HostBinding, Inject } from '@angular/core';
import { TranslationService } from './services/translation.service';
import { SharedService } from './services/shared.service';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Jorge-Portfolio';
  

  constructor(
    // Required for translations
    private translationService: TranslationService,
    // Required for shared functions
    private sharedService: SharedService,

    @Inject(DOCUMENT) private document: Document
  ) {}

  // Required for translations, change the text between the json
  switchLanguage(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    const selectedValue = checkbox.checked ? 'en' : 'es'; // Cambia al idioma inglés si el checkbox está marcado
    try {
      this.translationService.switchLanguage(selectedValue); // Llama al método para cambiar el idioma del servicio de traducción
    } catch (error) {
      console.error('Error al cambiar el idioma:', error);
    }
    this.toggleClassTranslate(); // Llama al método para alternar clases después de cambiar el idioma
  }
  // Add class 'es' for styles between transitions - comes from shared.service.ts
  toggleClassTranslate(){
    this.sharedService.toggleClassTranslate();
  }

  isDarkMode: boolean = false;
  
  toggleMode() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      this.document.documentElement.setAttribute('scheme', 'dark-mode');
    } else {
      this.document.documentElement.setAttribute('scheme', 'light-mode');
    }
  }

  ngOnInit(){
     // Obtener el elemento del encabezado
     const meterClaseScroll = document.getElementById('dark-language');
     // Agregar un listener al evento de scroll
     window.addEventListener('scroll', () => {
       // Verificar si el usuario ha hecho scroll más allá de un cierto umbral
       if (window.scrollY > 20) { // Cambia 100 por el valor que prefieras
         // Si ha hecho scroll, agregar la clase 'scrolled' al encabezado
         meterClaseScroll?.classList.add('scrolled');
       } else {
         // Si no ha hecho scroll suficiente, eliminar la clase 'scrolled' del encabezado
         meterClaseScroll?.classList.remove('scrolled');
       }
     });
  }

}
