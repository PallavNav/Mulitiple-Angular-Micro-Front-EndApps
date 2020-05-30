import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'micro-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  currentColor: string = "Current Color:";
  prevColor: string = "Current Color:";

  constructor() {

    window.dispatchEvent(new CustomEvent('mife-a', {
      detail: {
        type: 'show_dialog',
        name: 'close_file'
      }
    }));

   }

  ngOnInit() {
  }

}
