import { Component} from '@angular/core';
import { ServicesInAngular } from './services-in-angular/services-in-angular';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [ServicesInAngular],
})
export class App {}
