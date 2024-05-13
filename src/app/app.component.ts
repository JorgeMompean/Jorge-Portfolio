import { Component } from '@angular/core';
import { TranslationService } from './services/translation.service';
import { SharedService } from './services/shared.service';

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
    private sharedService: SharedService
  ) {}

  // Required for translations, change the text between the json
  switchLanguage(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    if (selectedValue) {
      try {
        this.translationService.switchLanguage(selectedValue); // Llama al método para cambiar el idioma del servicio de traducción
      } catch (error) {
        console.error('Error al cambiar el idioma:', error);
      }
      this.toggleClassTranlate(); // Llama al método para alternar clases después de cambiar el idioma
    }
  }
  // Add class 'es' for styles between transitions - comes from shared.service.ts
  toggleClassTranlate(){
    this.sharedService.toggleClassTranslate();
  }

}
