import { Component, OnInit } from '@angular/core';
import { ScrollService } from '../services/scroll.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(
    // Manejamos el scroll
    private scrollService: ScrollService
  ) { }

  ngOnInit(): void {
    this.scrollService.onScroll();
    this.scrollService.getScrollObservable().subscribe((scrolled) => {
      const meterClaseScroll = document.getElementById('header');
      if (scrolled) {
        meterClaseScroll?.classList.add('scrolled');
      } else {
        meterClaseScroll?.classList.remove('scrolled');
      }
    });

    /* BUTTON BACK TO TOP */
    const btn = document.getElementById('button-back-top') as HTMLElement;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    });
    btn.addEventListener('click', (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
