import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { TranslationService } from './translation.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Jorge-Portfolio';

  // Necessary for translations
  constructor(private translationService: TranslationService) {}
  switchLanguage(language: string): void {
    try {
      this.translationService.switchLanguage(language);
    } catch (error) {
      console.error('Error al cambiar el idioma:', error);
    }
  }

  addClassTrans = false;
  toggleClassTranlate(){
    this.addClassTrans = !this.addClassTrans;
  }
}
