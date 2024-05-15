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
  }

}
