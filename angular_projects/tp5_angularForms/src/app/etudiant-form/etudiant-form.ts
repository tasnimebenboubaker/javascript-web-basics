import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Etudiant } from '../etudiant/etudiant';


@Component({
  selector: 'app-etudiant-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './etudiant-form.html',
  styleUrls: ['./etudiant-form.css']
})
export class EtudiantFormComponent {
  classes = ['L2DSI1', 'L2DSI2', 'L2DSI3', 'L3DSI1', 'L3DSI2'];
  model = new Etudiant(18, 'Mohamed', this.classes[0], 'XYZ');
  submitted = false;

  onSubmit(form: any) {
    if (form.valid) {
      this.submitted = true;
    }
  }

newEtudiant(form: any) {
  // Réinitialiser le modèle avec les bons paramètres
  this.model = new Etudiant(42, '', '', '');
  // Réinitialiser le formulaire et ses indicateurs
  form.reset();
  this.submitted = false;
}

  get diagnostic() {
    return JSON.stringify(this.model);
  }
}
