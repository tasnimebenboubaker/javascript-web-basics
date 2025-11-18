import { Component } from '@angular/core';
import { EtudiantFormComponent } from './etudiant-form/etudiant-form';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [EtudiantFormComponent],
  template: `<app-etudiant-form></app-etudiant-form>`,
})
export class App { }
