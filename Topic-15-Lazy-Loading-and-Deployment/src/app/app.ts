import { Component, signal } from '@angular/core';
import { LazyLoading } from './lazy-loading/lazy-loading';

@Component({
  selector: 'app-root',
  imports: [LazyLoading],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Topic-15-Lazy-Loading-and-Deployment');
}
