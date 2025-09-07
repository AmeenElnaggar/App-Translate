import { Routes } from '@angular/router';
import { provideTranslationForRoute } from './shared/services/translation-path.token';

export const routes: Routes = [
  {
    path: 'component1',
    loadComponent: () => import('./pages/component1/component1').then((m) => m.Component1),
    providers: provideTranslationForRoute('component1'),
  },
  {
    path: 'component2',
    loadComponent: () => import('./pages/component2/component2').then((m) => m.Component2),
    providers: provideTranslationForRoute('component2'),
  },
];
