// translation.service.ts
import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private renderer: Renderer2;

  constructor(
    private translate: TranslateService, private rendererFactory: RendererFactory2
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  // Initializes and defaults to Spanish
  init(): void {
    this.translate.setDefaultLang('es');
    this.switchLanguage(this.translate.getDefaultLang());
  }

  // Function that changes the json of the text
  switchLanguage(language: string): void {
    this.translate.use(language);
  }
}
