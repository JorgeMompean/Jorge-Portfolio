import { Component, OnInit } from '@angular/core';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(
    // Comes from shared.service.ts so it works in the header.component.html line 3-6, addClass
    public sharedService: SharedService
  ) { }

  ngOnInit(): void {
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
    
  }

}
