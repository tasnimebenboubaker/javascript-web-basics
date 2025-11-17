import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Articles } from './articles/articles';
import { ListeArticles } from './liste-articles/liste-articles';
import { TaskManager } from './task-manager/task-manager';

@Component({
  selector: 'app-root',
  imports: [Welcome,Articles,ListeArticles,TaskManager],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tp4_angular');
}
