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
  switchLanguage(language: string): void {
    try {
      this.translationService.switchLanguage(language);
    } catch (error) {
      console.error('Error al cambiar el idioma:', error);
    }
  }

  // Add class 'es' for styles between transitions - comes from shared.service.ts
  toggleClassTranlate(){
    this.sharedService.toggleClassTranslate();
  }
}
