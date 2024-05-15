import { Component, HostBinding, Inject } from '@angular/core';
import { TranslationService } from './services/translation.service';
import { SharedService } from './services/shared.service';
import { DOCUMENT } from '@angular/common';
import { ScrollService } from './services/scroll.service';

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
    // Buscamos en el dom
    @Inject(DOCUMENT) private document: Document,
    // Manejamos el scroll
    private scrollService: ScrollService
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

  ngOnInit(): void{
    // Manejamos el scroll
    this.scrollService.onScroll();
    this.scrollService.getScrollObservable().subscribe((scrolled) => {
      const meterClaseScroll = document.getElementById('router');
      if (scrolled) {
        meterClaseScroll?.classList.add('scrolled');
      } else {
        meterClaseScroll?.classList.remove('scrolled');
      }
    });
  }

}
