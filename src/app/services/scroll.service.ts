// src/app/scroll.service.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private scrollSubject = new Subject<boolean>();
  private sectionSubject = new Subject<string>();

  constructor() {
    this.onScroll();
  }

  public onScroll() {
    window.addEventListener('scroll', () => {
      this.scrollSubject.next(window.scrollY > 10);
      this.detectSection();
    });
  }

  private detectSection() {
    const sections = document.querySelectorAll('section');
    let currentSection = '';

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 50 && rect.bottom >= 50) {
        currentSection = section.getAttribute('id') || '';
      }
    });

    this.sectionSubject.next(currentSection);
  }

  public getScrollObservable() {
    return this.scrollSubject.asObservable();
  }

  public getSectionObservable() {
    return this.sectionSubject.asObservable();
  }
}
