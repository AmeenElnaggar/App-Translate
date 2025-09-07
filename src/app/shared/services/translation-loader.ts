import { HttpClient } from '@angular/common/http';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { Inject, Injectable } from '@angular/core';
import { TRANSLATION_SCOPE } from './translation-path.token';

@Injectable()
export class CustomTranslateLoader implements TranslateLoader {
  constructor(private http: HttpClient, @Inject(TRANSLATION_SCOPE) private componentName: string) {}

  getTranslation(lang: string): Observable<any> {
    return this.http.get(`/assets/i18n/${this.componentName || 'shared'}/${lang}.json`);
  }
}
