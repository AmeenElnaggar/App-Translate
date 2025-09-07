import { Component, inject, effect } from '@angular/core';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '../../shared/services/language.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-component1',
  standalone: true,
  imports: [TranslateModule, RouterLink],
  template: `
    <button routerLink="/component2">go to component 2</button>
    <h2>{{ 'title-1' | translate }}</h2>
    <h2>{{ 'title-132091381209' | translate }}</h2>
    <button (click)="setLang('en')">English</button>
    <button (click)="setLang('ar')">عربي</button>
  `,
})
export class Component1 {
  private langService = inject(LanguageService);
  private translate = inject(TranslateService);

  constructor() {
    // this.langService.setComponentName('component1');

    effect(() => {
      const lang = this.langService.currentLanguage();
      this.translate.use(lang);
    });

    this.translate.use(this.langService.currentLanguage());
  }

  setLang(lang: string) {
    this.langService.setLanguage(lang);
  }
}
