import { Component, inject, computed } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../shared/services/language.service';

@Component({
  selector: 'app-component2',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <h2>{{ 'title-2' | translate }}</h2>

    <button (click)="setLang('en')">English</button>
    <button (click)="setLang('ar')">عربي</button>
  `,
})
export class Component2 {
  private langService = inject(LanguageService);
  private translate = inject(TranslateService);

  ngOnInit() {
    // this.langService.setComponentName('component2');
    this.translate.use(this.langService.currentLanguage());
  }

  setLang(lang: string) {
    this.langService.setLanguage(lang);
    this.translate.use(lang);
  }
}
