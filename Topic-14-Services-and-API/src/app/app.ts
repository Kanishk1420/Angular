import { Component} from '@angular/core';
import { ServicesInAngular } from './services-in-angular/services-in-angular';
import { ApiInAngular } from './api-in-angular/api-in-angular';
import { GetApisWithJsonServer } from './get-apis-with-json-server/get-apis-with-json-server';
import { PostApisWithJsonServer } from './post-apis-with-json-server/post-apis-with-json-server';
import { DeleteApisWithJsonServer } from './delete-apis-with-json-server/delete-apis-with-json-server';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [ServicesInAngular, ApiInAngular, GetApisWithJsonServer, PostApisWithJsonServer,DeleteApisWithJsonServer],
})
export class App {}
