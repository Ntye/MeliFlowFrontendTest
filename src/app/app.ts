import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './sidebar/sidebar';
import { PageHeader } from './page-header/page-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, PageHeader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
