import { Component} from '@angular/core';
import { ServicesInAngular } from './services-in-angular/services-in-angular';
import { ApiInAngular } from './api-in-angular/api-in-angular';
import { ApisWithJsonServer } from './apis-with-json-server/apis-with-json-server';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [ServicesInAngular, ApiInAngular, ApisWithJsonServer],
})
export class App {}
