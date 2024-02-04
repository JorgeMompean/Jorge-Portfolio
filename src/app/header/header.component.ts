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
  }

}
