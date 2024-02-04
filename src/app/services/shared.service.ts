import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }

  // Add class 'es' for styles between transitions
  addClassTrans = false;
  toggleClassTranslate() {
    this.addClassTrans = !this.addClassTrans;
  }

}
