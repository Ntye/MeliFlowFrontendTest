import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrls: ['./page-header.css'],
  standalone: true,
})
export class PageHeader {
  @Input() title: string = '';
}
