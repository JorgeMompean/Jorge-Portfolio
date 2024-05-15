import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private scrollSubject = new Subject<boolean>();

  constructor() { }

  public onScroll() {
    window.addEventListener('scroll', () => {
      this.scrollSubject.next(window.scrollY > 10);
    });
  }

  public getScrollObservable() {
    return this.scrollSubject.asObservable();
  }
}
