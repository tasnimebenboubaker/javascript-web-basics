import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
 selector: 'app-formulaire',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire.html',
  styleUrls: ['./formulaire.css']
})
export class Formulaire {
   etudiant = {
    nom: '',
    prenom: '',
    filiere: '',
    email: '',
    genre: '',
    dateNaissance: ''
  };

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Formulaire soumis :', this.etudiant);
    }
  }

}
