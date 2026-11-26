import { Component} from '@angular/core';
import { ServicesInAngular } from './services-in-angular/services-in-angular';
import { ApiInAngular } from './api-in-angular/api-in-angular';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [ServicesInAngular, ApiInAngular],
})
export class App {}
