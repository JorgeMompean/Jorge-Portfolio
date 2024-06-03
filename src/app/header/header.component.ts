import { Component, OnInit } from '@angular/core';
import { SharedService } from '../services/shared.service';
import { ScrollService } from '../services/scroll.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(
    // Comes from shared.service.ts so it works in the header.component.html line 3-6, addClass
    public sharedService: SharedService,
    private scrollService: ScrollService
  ) { }

  currentSection: string = 'home';
  scrolled: boolean = false;

  ngOnInit(): void {
    /* --- Manejo de menú hamburguesa --- */
    const navIcon = document.querySelector('#nav-icon1') as HTMLElement;
    const navMenu = document.querySelector('#nav-menu') as HTMLElement;

    function updateMenuState() {
      if (window.innerWidth > 768) {
        navIcon.classList.remove('open');
        navMenu.classList.remove('open');
      }
    }
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (window.innerWidth <= 768 && !target.matches('#nav-icon1')) {
        navIcon.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
    
    navIcon.addEventListener('click', (event) => {
      if (window.innerWidth <= 768) {
        event.stopPropagation(); // Evitar que el clic se propague al documento
        navIcon.classList.toggle('open');
        navMenu.classList.toggle('open');
      }
    });
    
    window.addEventListener('resize', updateMenuState);
    
    // Inicializa el estado del menú en función del tamaño actual de la ventana
    updateMenuState();

    /* --- Manejo scroll para hover del menú --- */
    this.scrollService.getSectionObservable().subscribe(section => {
      this.currentSection = section;
    });

    this.scrollService.getScrollObservable().subscribe(scrolled => {
      this.scrolled = scrolled;
    });
    

    this.addSmoothScroll();
  }

  addSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', (e: Event) => {
        e.preventDefault();
        
        const targetId = (link as HTMLAnchorElement).getAttribute('href');
        
        if (targetId) {
          const targetElement = document.getElementById(targetId.substring(1));
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }

}
