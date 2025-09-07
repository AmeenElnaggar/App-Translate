import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private language = signal<string>('en');
  private componentName = signal<string>('');

  currentLanguage = computed(() => this.language());

  currentComponentName = computed(() => this.componentName());

  setLanguage(lang: string) {
    this.language.set(lang);
  }

  setComponentName(name: string) {
    this.componentName.set(name);
  }
}
