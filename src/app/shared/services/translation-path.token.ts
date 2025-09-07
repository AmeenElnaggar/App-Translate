import { HttpClient } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { importProvidersFrom, EnvironmentProviders, Provider } from '@angular/core';
import { InjectionToken } from '@angular/core';
import { CustomTranslateLoader } from './translation-loader';

export const TRANSLATION_SCOPE = new InjectionToken<string>('TranslationScope');

export function provideTranslationForRoute(
  componentName: string
): (Provider | EnvironmentProviders)[] {
  return [
    {
      provide: TRANSLATION_SCOPE,
      useValue: componentName,
    },
    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useClass: CustomTranslateLoader,
          deps: [HttpClient, TRANSLATION_SCOPE],
        },
      })
    ),
  ];
}
